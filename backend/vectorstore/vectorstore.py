from services.embedding_service import generate_embeddings
from langchain_community.vectorstores import FAISS
import os

DB_FAISS_PATH = "vectorstore/db_faiss"

async def save_vectorstore(docs):
    embeddings = await generate_embeddings()
    # Check if the vector store already exists
    if os.path.exists(DB_FAISS_PATH) and os.path.exists(os.path.join(DB_FAISS_PATH, "index.faiss")):
        vector_store = FAISS.load_local(
            DB_FAISS_PATH,
            embeddings,
            allow_dangerous_deserialization=True
        )
        vector_store.add_documents(docs)
    else:
        vector_store = FAISS.from_documents(docs, embeddings)
        
    # Ensure the parent directory exists
    os.makedirs(os.path.dirname(DB_FAISS_PATH), exist_ok=True)
    vector_store.save_local(DB_FAISS_PATH)
    return vector_store

async def load_vectorstore():
    # Check if index files exist before trying to load
    if not os.path.exists(DB_FAISS_PATH) or not os.path.exists(os.path.join(DB_FAISS_PATH, "index.faiss")):
        return None
    embeddings = await generate_embeddings()
    vector_store = FAISS.load_local(
        DB_FAISS_PATH, 
        embeddings, 
        allow_dangerous_deserialization=True
    )
    return vector_store

async def delete_from_vectorstore(doc_id: int):
    embeddings = await generate_embeddings()
    vector_store = await load_vectorstore()
    if not vector_store:
        return
        
    # Find docstore keys that match the document_id
    keys_to_delete = [
        key for key, doc in vector_store.docstore._dict.items()
        if doc.metadata.get("document_id") == doc_id
    ]
    
    if keys_to_delete:
        vector_store.delete(keys_to_delete)
        # If no documents are left, delete the local store files
        if len(vector_store.docstore._dict) == 0:
            import shutil
            if os.path.exists(DB_FAISS_PATH):
                shutil.rmtree(DB_FAISS_PATH)
        else:
            vector_store.save_local(DB_FAISS_PATH)

