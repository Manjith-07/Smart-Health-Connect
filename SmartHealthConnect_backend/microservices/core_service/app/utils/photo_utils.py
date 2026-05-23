import base64
import io
from config.db_init import bucket
from bson import ObjectId
from fastapi.responses import StreamingResponse

async def uploadPhoto(media: str):
    try:
        image_bytes = base64.b64decode(media)
    except Exception:
        return {"error": "Invalid base64 string"}

    stream = io.BytesIO(image_bytes)
    file_id = await bucket.upload_from_stream('a',stream)
    return str(file_id)

async def downloadPhoto(media_ref: str):
    try:
        file_id = ObjectId(media_ref)
    except Exception:
        return {'success': False, "message": "Invalid photo ref"}

    stream = await bucket.open_download_stream(file_id)
    return StreamingResponse(stream, media_type="image/jpeg")

