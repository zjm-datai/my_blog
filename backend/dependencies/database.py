from extensions.ext_database import get_session

async def db_session():
    async for s in get_session():
        yield s
