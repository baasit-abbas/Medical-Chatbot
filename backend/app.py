from flask import Flask , request , jsonify
from src.model import med_model , topic_model
from src.db import get_db
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/')
def hello():
    return jsonify({'status':'ok'})

@app.route('/get_res',methods=['POST'])
def get_res():
    user_input = request.json
    print(user_input)
    res = med_model(user_input)
    print(res['answer'])
    return jsonify({'chatbot':res['answer']})

@app.route('/get_topic',methods=['POST'])
def get_topic():
    data = request.json
    text = data["text"]
    prev_topics = data['prevTopics']
    res = topic_model.invoke({'input':text,'prevTopics':prev_topics})
    return jsonify({'topic':res.content})

@app.route('/questions',methods=['GET','POST'])
def questions():
    conn , cursor = get_db()
    if request.method == 'GET':
        cursor.execute("""
            select question from questions
            group by question
            order by count(*) desc
            limit 5        
            """)
        res = cursor.fetchall()
        answer = []
        for question in res:
            answer.append(question[0])
        return jsonify({'questions':answer})
    elif request.method == 'POST':
        data = request.json
        question = data['question']
        cursor.execute(f"""
            insert into questions (question)
                values ('{question}');                
        """)
        conn.commit()
        return jsonify({'message':'Question recieved'})

if __name__ == '__main__':
    app.run(debug=True)
