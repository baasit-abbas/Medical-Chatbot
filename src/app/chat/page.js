"use client";
import Item from "@/Components/Item";
import React, { useEffect, useState } from "react";
import { FaRocketchat } from "react-icons/fa";
import { API } from "../lib/auth_client";
import Bot from "@/Components/Bot";
import Loader from "@/Components/Loader";
import User from "@/Components/User";
import { signOut } from "next-auth/react";
import { toast } from "react-toastify";

const Page = () => {
  const [question, setquestion] = useState("");
  const [QandA, setQandA] = useState([]);
  const [first, setfirst] = useState(true);
  const [currTopic, setcurrTopic] = useState(0);
  const [loading, setloading] = useState(false);
  const [allTopics, setallTopics] = useState([]);
  const [topQuestions, settopQuestions] = useState([]);

  useEffect(() => {
    const fetchTopic = async () => {
      const all = await API.get("api/chat");
      setallTopics(Array.from(all.topics));
      const questions = await API.get('http://127.0.0.1:5000/questions')
      settopQuestions(questions.questions)
    };
    fetchTopic();
  }, []);

  const handleTopic = async (id) => {
    const newQnadAs = await API.get(`api/chat/${id}`);
    setcurrTopic(id);
    setfirst(false);
    setQandA(newQnadAs);
  };

  const handleNew = () => {
    setQandA([]);
    setcurrTopic("");
    setfirst(true);
  };

  const firstQuestion = async (que) => {
    const data = await API.post("http://127.0.0.1:5000/get_topic", {
      text: que,
      prevTopics: allTopics.map((topic) => topic[1]),
    });
    await API.post("/api/chat", { topic: data.topic });
    setfirst(false);
    const all = await API.get("api/chat");
    setcurrTopic(all.topics[0]);
    setallTopics(Array.from(all.topics));
    return all.topics[0];
  };

  const sendQustion = async (question) => {
    await API.post("http://127.0.0.1:5000/questions", { question: question });
  };

  const sendData = async (topic, chat) => {
    await API.post(`/api/chat/${topic}`, { chat: chat });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question){
      return
    }
    const que = question;
    const f = first
    setfirst(false)
    let newQandA = [{ user: que, bot: null }, ...QandA];
    setquestion("");
    setQandA(newQandA);
    setloading(true);
    const res = await API.post("http://127.0.0.1:5000/get_res", {
      question: que,
    });
    newQandA[0].bot = res.chatbot;
    setQandA([...newQandA]);
    setloading(false);
    const chat = newQandA[0];
    let topic = currTopic;
    if (f) {
      topic = await firstQuestion(que);
    }
    await sendData(topic, chat);
    await sendQustion(que);
  };

  const handleDelete = async (id) => {
    let newallTopics = [...allTopics]
    idx = newallTopics.findIndex((t) => t[0] === id)
    newallTopics.splice(idx,1)
    setallTopics(newallTopics)
    const res = await API.delete('api/chat',{id:id})
    if (res.error){
      toast.error(res.error)
    }
    toast.success(res.message)
  }

  const handleEdit = async (id,new_topic) => {
    let newallTopics = [...allTopics]
    idx = newallTopics.findIndex((t) => t[0] === id)
    newallTopics[idx] = new_topic
    setallTopics(newallTopics)
    const res = await API.put('api/chat',{_id:id,new_topic})
    if (res.error){
      toast.error(res.erorr)
    }
    else{
      toast.success(res.message)
    }

  }

  return (
    <div className="h-screen flex bg-blue-600">
      <div className="w-[20%] h-full overflow-y-auto bg-blue-400 p-3 flex flex-col gap-12 relative z-50">
        <div
          onClick={handleNew}
          className="flex gap-5 items-center font-bold text-xl p-2 rounded-xl bg-blue-500 cursor-pointer"
        >
          <FaRocketchat size={25} />
          <h1>New Chat:</h1>
        </div>
        <div className="flex flex-col gap-3">
          <h1 className="font-bold text-lg text-gray-200">Your Chats</h1>
          {allTopics.map((topic) => {
            return (
              <Item
                key={topic[0]}
                id={topic[0]}
                name={topic[1]}
                func={handleTopic}
                deletefunc = {handleDelete}
                editfunc = {handleEdit}
                active={currTopic}
              />
            );
          })}
        </div>
      </div>
      <div className="w-[80%] h-[87%] overflow-y-auto relative z-0">
        <div className="fixed top-0 left-77 right-4 border-b-2 border-b-green-400 h-15 flex items-center justify-center z-10 bg-blue-700 gap-15">
          <h1 className="text-3xl font-bold text-gray-300">Medical Chatbot</h1>
          <button
            className="px-3 py-2 rounded-xl bg-blue-600 text-white font-bold cursor-pointer hover:bg-blue-500 transition-all duration-all"
            onClick={() => signOut({ callbackUrl: "/login" })}
          >
            Sign Out
          </button>
        </div>
        <div className="flex flex-col gap-5 pt-20 px-30">
          {QandA.map((item, index) => {
            return (
              <div className="flex flex-col gap-5" key={index}>
                <User name={item.user} />
                {item.bot ? <Bot name={item.bot} /> : <Bot name={<Loader />} />}
              </div>
            );
          })}
        </div>

        {first &&
        <div className="flex flex-wrap w-full fixed top-1/2 translate-y-[-180%] px-30  py-3 gap-3 ">
          {topQuestions.map((topic) => {
            return (
                <p onClick={() => setquestion(topic)} key={topic} className="p-2 rounded-xl bg-blue-800 text-white text-md cursor-pointer hover:bg-blue-700 transition-all duration-300">
                  {topic}
                </p>
            );
          })
          }
          </div>}

        <form
          onSubmit={handleSubmit}
          className={`fixed ${first ? "bottom-1/2 translate-y-[50%]" : "bottom-4"} left-100 right-20 z-10 transition-all duration-300`}
        >
          <input
            onChange={(e) => setquestion(e.target.value)}
            value={question}
            className="w-full p-4 pr-27 rounded-full border-none outline-none placeholder:text-blue-400 placeholder:text-md text-xl text-gray-200 bg-blue-500"
            type="text"
            placeholder="Ask About Medical"
            required
          />
          <button
            type="submit"
            disabled={loading}
            onClick={handleSubmit}
            className="text-gray-200 rounded-xl px-4 py-3 absolute top-1/2 translate-y-[-50%] right-2 bg-blue-800 cursor-pointer"
          >
            Ask
          </button>
        </form>
      </div>
    </div>
  );
};

export default Page;
