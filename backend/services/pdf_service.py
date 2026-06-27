from database.database import create_metadata
from fastapi import UploadFile
from langchain_community.document_loaders import PyPDFLoader
import tempfile
import os
from langchain.text_splitter import RecursiveCharacterTextSplitter




async def process_pdf(files: list[UploadFile]):
    all_chunks = []
    for file in files:
        with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as temp_file:
            contents = await file.read()
            temp_file.write(contents)
            temp_path = temp_file.name
            
        doc_id = await create_metadata(file.filename)

        try:
            loader = PyPDFLoader(temp_path)
            documents = loader.load()
            
            # Split documents into chunks
            chunks = text_splitter(documents)
            
            # Attach custom metadata to each chunk
            for chunk in chunks:
                page_num = chunk.metadata.get("page", 0) + 1
                chunk.metadata = {
                    "document_id": doc_id,
                    "filename": file.filename,
                    "page": page_num
                }
            all_chunks.extend(chunks)
        finally:
            # Safely clean up the temp file
            if os.path.exists(temp_path):
                os.remove(temp_path)
    return all_chunks

def text_splitter(documents):
    splitter = RecursiveCharacterTextSplitter(    
        chunk_size=1000, 
        chunk_overlap=200,
        length_function=len
    )
    texts = splitter.split_documents(documents)
    return texts