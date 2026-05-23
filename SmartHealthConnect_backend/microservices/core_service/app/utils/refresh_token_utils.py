from datetime import datetime
from zoneinfo import ZoneInfo
from sqlalchemy import delete
from models.auth import RefreshToken

async def delete_expired_refresh_tokens(db):
    try:
        async with db.Session() as session:
            current_time = datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None)
            
            # Build the delete statement
            stmt = delete(RefreshToken).where(RefreshToken.expires_at < current_time)
            
            # Execute the statement
            result = await session.execute(stmt)
            await session.commit()
            
            # result.rowcount contains the number of deleted rows
            deleted_count = result.rowcount
            if deleted_count > 0:
                print(f"Successfully deleted {deleted_count} expired refresh tokens.")
            else:
                print("No expired refresh tokens to delete.")
                
            return deleted_count

    except Exception as e:
        print(f"An error occurred during token cleanup: {e}")
        db.rollback()
        return 0