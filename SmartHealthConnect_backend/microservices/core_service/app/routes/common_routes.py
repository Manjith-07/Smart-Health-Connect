from fastapi import APIRouter, HTTPException
from fastapi.responses import JSONResponse
from fastapi.responses import StreamingResponse
from utils.photo_utils import downloadPhoto

router = APIRouter()

@router.get("/get_image/{media_ref}")
async def get_image(media_ref: str):
    try:
        response = await downloadPhoto(media_ref)
        if type(response) == StreamingResponse:
            return response
        elif response['success'] == False:
            return JSONResponse(status_code=404, content={"detail": response['message']})
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Internal Server Error")
