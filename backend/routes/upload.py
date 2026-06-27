from fastapi import APIRouter, UploadFile, File
from services.pdf_service import process_pdf
from vectorstore.vectorstore import save_vectorstore

router = APIRouter(prefix="/upload", tags=["Upload"])


@router.post("/")
async def upload_pdf(file: list[UploadFile] = File(...)):
    chunks = await process_pdf(file)
    await save_vectorstore(chunks)
    return {
        "message": "PDF uploaded and indexed successfully",
        "total_chunks": len(chunks)
    }