try:
    from src.helper import *
except:
    logger.error('Failed to load from helper.py')
from pinecone import Pinecone
from langchain_pinecone import PineconeVectorStore
import os
from dotenv import load_dotenv
load_dotenv()

docs = load_data()
chunks = divide_chunks(docs)
embeddings = get_embeddings()

os.environ['PINECONE_API_KEY'] = os.getenv('PINECONE_API_KEY')

Pinecone()
index_name = 'medical'

index = PineconeVectorStore.from_documents(chunks,embeddings,index_name=index_name)


