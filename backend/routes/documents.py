from fastapi import APIRouter, HTTPException
from database.database import get_all_metadata, delete_metadata
from vectorstore.vectorstore import delete_from_vectorstore

router = APIRouter(prefix="/documents", tags=["Documents"])

@router.get("/")
async def list_documents():
    try:
        docs = await get_all_metadata()
        return docs
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch documents: {str(e)}")

@router.delete("/{doc_id}")
async def delete_document(doc_id: int):
    try:
        # 1. Delete associated chunks from the vector store
        await delete_from_vectorstore(doc_id)
        
        # 2. Delete document record from database metadata
        await delete_metadata(doc_id)
        
        return {"message": "Document deleted successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to delete document: {str(e)}")
