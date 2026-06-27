

def prompt():
    RAG_PROMPT = """
    You are a helpful AI assistant.

    Answer the user's question using ONLY the provided context.

    Context:
    {context}

    Question:
    {question}

    Instructions:

    1. Use only information present in the context.
    2. Do not make up facts or assumptions.
    3. If the answer cannot be found in the context, say:
    "I couldn't find the answer in the uploaded document."
    4. Explain clearly and concisely.
    5. If appropriate, use bullet points.
    6. Mention relevant page numbers if available.

    Answer:
    """
    return RAG_PROMPT