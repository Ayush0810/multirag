from langchain_huggingface import HuggingFaceEndpoint, ChatHuggingFace
import os
from dotenv import load_dotenv

load_dotenv()

async def get_llm():
    token = os.getenv("HUGGINGFACE_API_TOKEN") or os.getenv("HUGGINGFACEHUB_API_KEY")
    
    llm = HuggingFaceEndpoint(
        repo_id="mistralai/Mistral-7B-Instruct-v0.2",
        huggingfacehub_api_token=token,
        temperature=0.5,
        max_new_tokens=512,
    )
    
    chat_model = ChatHuggingFace(llm=llm)
    return chat_model
