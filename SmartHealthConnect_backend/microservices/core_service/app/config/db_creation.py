from alchemical.aio import Alchemical
from motor.motor_asyncio import AsyncIOMotorClient
from pymongo.server_api import ServerApi

def create_pg_db(db_url: str):
    db = Alchemical(db_url, engine_options={
        'pool_size': 10,
        'max_overflow':20,
    })
    return db

def create_mongo_client(db_url: str):
    client = AsyncIOMotorClient(db_url)#, server_api=ServerApi('1'))
    try:
        res = client.admin.command('ping')
        print(f"{res}:Pinged your deployment. You successfully connected to MongoDB!")
    except Exception as e:
        print(e)
    return client
