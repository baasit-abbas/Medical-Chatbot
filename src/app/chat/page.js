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
import { closestCenter, DndContext } from "@dnd-kit/core";
import { arrayMove, SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { GiHamburgerMenu } from "react-icons/gi";
import { MdCancel } from "react-icons/md";

const Page = () => {
  const [question, setquestion] = useState("");
  const [QandA, setQandA] = useState([]);
  const [first, setfirst] = useState(true);
  const [currTopic, setcurrTopic] = useState(0);
  const [loading, setloading] = useState(false);
  const [allTopics, setallTopics] = useState([]);
  const [topQuestions, settopQuestions] = useState([]);
  const [show, setshow] = useState(null);
  const [isEdit, setisEdit] = useState(null);
  const [ShowMenu, setShowMenu] = useState(false)


  useEffect(() => {
    const fetchTopic = async () => {
      const all = await API.get("api/chat");
      setallTopics(Array.from(all.topics));
      const questions = await API.get("http://127.0.0.1:5000/questions");
      settopQuestions(questions.questions);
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

  const firstQuestion = async (que,pos) => {
    const data = await API.post("http://127.0.0.1:5000/get_topic", {
      text: que,
      prevTopics: allTopics.map((topic) => topic[1]),
    });
    await API.post("/api/chat", { topic: data.topic , position : pos });
    setfirst(false);
    const all = await API.get("api/chat");
    setcurrTopic(all.topics[all.topics.length - 1][0]);
    setallTopics(Array.from(all.topics));
    return all.topics[all.topics.length - 1][0];
  };

  const sendQustion = async (question) => {
    await API.post("http://127.0.0.1:5000/questions", { question: question });
  };

  const sendData = async (topic, chat) => {
    await API.post(`/api/chat/${topic}`, { chat: chat });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question) {
      return;
    }
    const que = question;
    const f = first;
    setfirst(false);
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
      let pos = allTopics.length
      topic = await firstQuestion(que,pos);
    }
    await sendData(topic, chat);
    await sendQustion(que);
  };

  const handleDelete = async (id) => {
    if (id === currTopic){
      handleNew()
    }
    let newallTopics = [...allTopics];
    const idx = newallTopics.findIndex((t) => t[0] === id);
    newallTopics.splice(idx, 1);
    setallTopics(newallTopics);
    const res = await API.delete("api/chat", { id: id });
    if (res.error) {
      toast.error(res.error);
    }
    toast.success(res.message);
  };

  const handleEdit = async (id, new_topic) => {
    let newallTopics = [...allTopics];
    const idx = newallTopics.findIndex((t) => t[0][0] === id);
    newallTopics[idx] = new_topic;
    setallTopics(newallTopics);
    const res = await API.put("api/chat", { _id: id, new_topic });
    if (res.error) {
      toast.error(res.erorr);
    } else {
      toast.success(res.message);
    }
  };

  const handleDrag = async (e) => {
    const { active, over } = e;
    if (!over || active.id === over.id) return null;
    let idx1 = allTopics.findIndex((e) => active.id === e[0]);
    let idx2 = allTopics.findIndex((e) => over.id === e[0]);
    const movedTopics =  arrayMove(allTopics, idx1, idx2)
    setallTopics(movedTopics)
    const new_positions = []
    for (let index in movedTopics){
      new_positions.push([index,movedTopics[index][0]])
    }
    await API.put('api/chat',{positions:new_positions})
  };

  return (
    <div className="min-h-screen flex bg-blue-600">
      <div className={`md:w-[20%] w-full bg-blue-400 p-3 ${ShowMenu ? 'translate-y-0':'md:translate-x-0 -translate-x-full'} flex flex-col gap-12 z-50 transition-all duration-400`}>
        <div
          onClick={handleNew}
          className="flex gap-5 items-center md:justify-start justify-center font-bold text-xl p-2 rounded-xl bg-blue-500 cursor-pointer"
        >
          <FaRocketchat size={25} />
          <h1>New Chat:</h1>
          <MdCancel onClick={(e) => {e.stopPropagation() ;setShowMenu(false)}} className="active:scale-[95] md:hidden" size={30}/>
        </div>
        <div className="flex flex-col gap-3">
          <h1 className="font-bold text-lg text-gray-200">Your Chats</h1>
          <DndContext collisionDetection={closestCenter} onDragEnd={handleDrag}>
            <SortableContext items={allTopics.map((e) => e[0])} strategy={verticalListSortingStrategy}>
              {allTopics.map((topic) => {
                return (
                  <Item
                    key={topic[0]}
                    id={topic[0]}
                    name={topic[1]}
                    func={handleTopic}
                    deletefunc={handleDelete}
                    editfunc={handleEdit}
                    active={currTopic}
                    show={show}
                    setshow={setshow}
                    isEdit={isEdit}
                    setisEdit={setisEdit}
                  />
                );
              })}
            </SortableContext>
          </DndContext>
        </div>
      </div>
      <div className={`md:w-[80%] w-full min-h-screen z-0 ${ShowMenu ? 'md:fixed hidden':'fixed' } right-0 top-0 bottom-0`}>
        <div className="fixed md:top-0 top-1 md:left-77 left-0 md:translate-y-0 md:right-4 right-0 border-b-2 border-b-green-400 h-15 flex items-center md:justify-center z-10 bg-blue-700 md:gap-15 gap-0 justify-around">
          <GiHamburgerMenu onClick={() => setShowMenu(true)} size={25} className="text-white md:hidden block" />
          <h1 className="md:text-3xl text-xl font-bold text-gray-300">Medical Chatbot</h1>
          <button
            className="px-3 py-2 rounded-xl bg-blue-600 text-white font-bold cursor-pointer hover:bg-blue-500 transition-all duration-all"
            onClick={() => signOut({ callbackUrl: "/login" })}
          >
            Sign Out
          </button>
        </div>
        <div className="flex flex-col gap-5 pt-20 md:px-30 px-3 md:h-[87%] h-[95%] overflow-y-auto">
          {QandA.map((item, index) => {
            return (
              <div className="flex flex-col gap-5" key={index}>
                <User name={item.user} />
                {item.bot ? <Bot name={item.bot} /> : <Bot name={<Loader />} />}
              </div>
            );
          })}
        </div>

        {first && (
          <div className="flex md:flex-wrap w-full fixed top-1/2 md:translate-y-[-180%] translate-y-[-150%] md:px-30  md:py-3 md:gap-3 gap-1 ">
            {topQuestions.map((topic) => {
              return (
                <p
                  onClick={() => setquestion(topic)}
                  key={topic}
                  className="md:p-2 p-1 rounded-xl bg-blue-800 text-white md:text-md cursor-pointer text-sm hover:bg-blue-700 transition-all duration-300"
                >
                  {topic}
                </p>
              );
            })}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className={`fixed ${first ? "bottom-1/2 translate-y-[50%]" : "bottom-0"} md:left-100 md:right-20 left-3 right-3 z-10 transition-all duration-300 pb-4 bg-blue-600`}
        >
          <input
            onChange={(e) => setquestion(e.target.value)}
            value={question}
            className="w-full p-4 md:pr-27 pr-10 rounded-full border-none outline-none placeholder:text-blue-400 placeholder:text-md text-xl text-gray-200 bg-blue-500"
            type="text"
            placeholder="Ask About Medical"
            required
          />
          <button
            type="submit"
            disabled={loading}
            onClick={handleSubmit}
            className="text-gray-200 rounded-xl px-4 py-3 absolute top-1/2 translate-y-[-65%] right-2 bg-blue-800 cursor-pointer"
          >
            Ask
          </button>
        </form>
      </div>
    </div>
  );
};

export default Page;
