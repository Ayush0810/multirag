from fastapi import HTTPException
from vectorstore.vectorstore import load_vectorstore
from services.llm_service import get_llm
from prompts.rag_prompts import prompt as get_rag_prompt

async def get_chat_response(question: str):
    # 1. Load vectorstore index
    db = await load_vectorstore()
    if not db:
        raise HTTPException(
            status_code=400, 
            detail="No PDF document has been uploaded yet. Please upload a PDF first."
        )

    # 2. Retrieve relevant chunks (top k=3)
    retriever = db.as_retriever(search_kwargs={"k": 3})
    docs = retriever.invoke(question)

    # 3. Build context and track references/sources
    context_parts = []
    sources = []
    
    for doc in docs:
        page_num = doc.metadata.get("page", 0) + 1  # 1-indexed for human readability
        context_parts.append(f"[Page {page_num}]: {doc.page_content}")
        sources.append({
            "page": page_num,
            "content": doc.page_content
        })
        
    context = "\n\n".join(context_parts)
    
    # 4. Format RAG prompt
    rag_template = get_rag_prompt()
    formatted_prompt = rag_template.format(context=context, question=question)

    # 5. Call LLM for generation
    chat_model = await get_llm()
    response = chat_model.invoke(formatted_prompt)

    return {
        "answer": response.content.strip(),
        "sources": sources
    }
