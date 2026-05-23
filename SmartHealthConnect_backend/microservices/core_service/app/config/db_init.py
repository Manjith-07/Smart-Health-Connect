from config.db_creation import create_pg_db, create_mongo_client
from motor.motor_asyncio import AsyncIOMotorGridFSBucket

from models import *

DB_URL = 'postgresql+asyncpg://admin:password@postgres_container:5432/shc_db'
MONGO_URL = 'mongodb://admin:password@mongo_container:27017/?authSource=admin'

mongo_client = create_mongo_client(MONGO_URL)
mongo_db = mongo_client["shc_db"]
bucket = AsyncIOMotorGridFSBucket(mongo_db)

db = create_pg_db(DB_URL)
