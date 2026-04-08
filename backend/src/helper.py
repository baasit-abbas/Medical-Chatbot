from src.logger import logger
try:
    from langchain_community.document_loaders import PyPDFDirectoryLoader
    from langchain_text_splitters import RecursiveCharacterTextSplitter
    from langchain_huggingface import HuggingFaceEmbeddings
except:
    logger.error('Faied to load libraries')

def load_data():
    loader = PyPDFDirectoryLoader(r'C:\Users\syedb\OneDrive\Desktop\Projects\medical-chatbot\backend')
    return loader.load()

def divide_chunks(docs):
    splitter = RecursiveCharacterTextSplitter(chunk_size=1000,chunk_overlap=50)
    return splitter.split_documents(docs)

def get_embeddings():
    return HuggingFaceEmbeddings(model='all-MiniLM-L6-v2')
