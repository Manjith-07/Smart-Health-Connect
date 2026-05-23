import asyncio
from fastapi import FastAPI, Depends
from apscheduler.schedulers.asyncio import AsyncIOScheduler
from apscheduler.triggers.interval import IntervalTrigger
from contextlib import asynccontextmanager
from apscheduler.jobstores.sqlalchemy import SQLAlchemyJobStore

from config.db_init import db
from routes.auth_routes import require_role
from routes.auth_routes import router as auth_router
from routes.admin_routes import router as admin_router
from routes.common_routes import router as common_router
from routes.patient_routes import router as patient_router
from utils.refresh_token_utils import delete_expired_refresh_tokens

SYNC_DATABASE_URL = "postgresql+psycopg2://admin:password@postgres_container:5432/shc_db"

jobstores = {
    'default': SQLAlchemyJobStore(url=SYNC_DATABASE_URL) 
}

# When setting up, the apscheduler_jobs table has to be manually created first using below lines of code: 
# from sqlalchemy import create_engine
# engine = create_engine(SYNC_DATABASE_URL)
# jobstore = SQLAlchemyJobStore(url=SYNC_DATABASE_URL)
# jobstore.jobs_t.metadata.create_all(engine)

# Define what to do if a job was missed during downtime
executors = {'default': {'type': 'asyncio'}}

coalesce_policy = {
    'default': {
        'coalesce': True,  # If multiple runs were missed, only run it once.
        'max_instances': 1, # Only allow one instance of the job to run at a time.
        'misfire_grace_time': 3600 
    }
}

async def run_token_cleanup_job():
        print("Scheduler is executing the token cleanup job...")
        async with db.Session() as session:
            await delete_expired_refresh_tokens(db)
        print("Token cleanup job finished.")
    
@asynccontextmanager
async def lifespan(app: FastAPI):
    # This code runs on startup
    scheduler = AsyncIOScheduler(
        jobstores=jobstores, 
        executors=executors, 
        job_defaults=coalesce_policy
    )

    scheduler.start()
    
    job_id = "delete_expired_tokens_job"
    if scheduler.get_job(job_id) is None:
        scheduler.add_job(
            run_token_cleanup_job,
            trigger=IntervalTrigger(hours=3),
            id="delete_expired_tokens_job",
            name="Delete expired refresh tokens daily",
        )
    
    print("Token cleanup scheduler started. Will run every 3 hours.")
    
    yield
    
    # This code runs on shutdown
    print("Shutting down token cleanup scheduler.")
    scheduler.shutdown()

app = FastAPI(
    title="SmartHealthConnect",
    lifespan=lifespan
)
app.include_router(auth_router, prefix="/auth", tags=["Authorization"])
app.include_router(admin_router, prefix="/admin", tags=["Admin"], dependencies=[Depends(require_role(['admin']))])
app.include_router(common_router, prefix="/common", tags=["Common"], dependencies=[Depends(require_role(['admin', 'patient', 'worker']))])
app.include_router(patient_router, prefix="/patient", tags=["Patient"], dependencies=[Depends(require_role(['patient']))])

# @app.on_event("startup")
# async def startup_event():
#         # Initialize the database connection
#     await db.create_all()