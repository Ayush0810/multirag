from fastapi import APIRouter
from schemas.chat import ChatRequest, ChatResponse
from services.retrieval_service import get_chat_response

router = APIRouter(prefix="/chat", tags=["Chat"])

@router.post("/", response_model=ChatResponse)
async def chat_with_pdf(request: ChatRequest):
    result = await get_chat_response(request.question)
    return ChatResponse(
        answer=result["answer"],
        sources=result["sources"]
    )
