from langchain_groq import ChatGroq
from src.logger import logger
from langchain_classic.memory import ConversationBufferWindowMemory
from langchain_classic.chains import ConversationalRetrievalChain
from src.index import index
try:
    from src.prompt import *
except:
    logger.error('Failed to load from prompt')
from langchain_openai import ChatOpenAI
import os
from dotenv import load_dotenv
load_dotenv()

os.environ['OPENAI_API_KEY'] = os.getenv('OPENAI_API_KEY')
os.environ['GROQ_API_KEY'] = os.getenv('GROQ_API_KEY')

llm = ChatGroq(model='llama-3.1-8b-instant',temperature=0.7)

memory = ConversationBufferWindowMemory(
    k=30,
    memory_key='chat_history',
    return_messages=True
)

med_model = ConversationalRetrievalChain.from_llm(
    llm=llm,
    memory=memory,
    retriever=index.as_retriever(),
    combine_docs_chain_kwargs={'prompt':med_prompt}
)


openai_llm = ChatOpenAI(model='gpt-4.1-mini')

topic_model = topic_promot|openai_llm



