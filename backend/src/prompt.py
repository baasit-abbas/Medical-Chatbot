from langchain_core.prompts import ChatPromptTemplate


med_prompt = ChatPromptTemplate.from_template(
    """
    {context}
    {chat_history}
    Answer using only the context above.
    If the answer is not in context, say I am trained only on medical information and cannot answer that question.
    If the user sends a greeting (for example: hello, hi, how are you , bye), or if someone tells his/her name reply normally.
    Provide only the final answer and do not repeat the question.
    Just answer the current Question
    question: {question}
    """
)

topic_promot = ChatPromptTemplate.from_template(
    """
    You are an expert in extracting topic from a question or any user input.
    You will be provided a text you have generate a topic from that text of 2 or 3 words please
    provide the most accurate topic name from the text
    Just give the topic name nothing else
    Please Never generate the same topic as in this array {prevTopics} . Please never generate the same topic as in this prevTopics
    Text:{input}
"""
)