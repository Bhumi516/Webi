import os
import uuid
import aiofiles
from fastapi import UploadFile, HTTPException
from app.config import get_settings

settings = get_settings()


def ensure_upload_dir() -> str:
    upload_path = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), settings.upload_dir)
    os.makedirs(upload_path, exist_ok=True)
    return upload_path


async def save_upload(file: UploadFile) -> tuple[str, str, int]:
    max_size = settings.max_upload_size_mb * 1024 * 1024
    content = await file.read()

    if len(content) > max_size:
        raise HTTPException(status_code=400, detail=f"File too large. Max {settings.max_upload_size_mb}MB")

    allowed_extensions = {".pdf", ".doc", ".docx", ".png", ".jpg", ".jpeg", ".gif", ".zip", ".txt", ".svg"}
    ext = os.path.splitext(file.filename or "")[1].lower()
    if ext not in allowed_extensions:
        raise HTTPException(status_code=400, detail="File type not allowed")

    upload_dir = ensure_upload_dir()
    unique_name = f"{uuid.uuid4().hex}{ext}"
    file_path = os.path.join(upload_dir, unique_name)

    async with aiofiles.open(file_path, "wb") as f:
        await f.write(content)

    return unique_name, file.filename or unique_name, len(content)
