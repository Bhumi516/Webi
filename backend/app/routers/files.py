import os
from fastapi import APIRouter
from fastapi.responses import FileResponse
from app.config import get_settings

router = APIRouter(prefix="/files", tags=["files"])
settings = get_settings()


@router.get("/{filename}")
def get_file(filename: str):
    upload_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), settings.upload_dir)
    file_path = os.path.join(upload_dir, filename)
    if not os.path.exists(file_path):
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail="File not found")
    return FileResponse(file_path)
