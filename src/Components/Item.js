"use client";
import React, { useEffect, useRef, useState } from "react";
import { BsThreeDots } from "react-icons/bs";
import { MdOutlineDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { useSortable } from "@dnd-kit/sortable";
import { FaEquals } from "react-icons/fa";

const Item = (props) => {
  const [Topic, setTopic] = useState(props.name);
  const ref = useRef();
  const inputRef = useRef();
  const handleSubmit = (e) => {
    e.preventDefault();
    props.setshow(null);
    props.editfunc(props.id, Topic);
    props.setisEdit(null);
  };

  const { setshow, setisEdit } = props;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setshow(null);
        setisEdit(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [setshow, setisEdit]);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: props.id });
  const style = transform
    ? {
        transform: `translate(0,${transform.y}px)`,
        transition,
        opacity: isDragging ? 0.9 : 1,
      }
    : undefined;

  return (
    <div style={style} ref={setNodeRef} className="relative">
      <form onSubmit={handleSubmit}>
        <div
          className={`cursor-pointer ${props.id === props.active ? "bg-blue-600" : "bg-blue-500"} flex items-center justify-between relative rounded-xl w-full h-full`}
        >
          <FaEquals
            {...attributes}
            {...listeners}
            className="absolute top-1/2 translate-y-[-50%] left-0 cursor-grab border-none outline-none touch-none select-none"
            size={20}
          />
          <input
            onClick={() => {
              props.id !== props.isEdit ? props.func(props.id) : undefined;
            }}
            onChange={(e) => setTopic(e.target.value)}
            ref={inputRef}
            type="text"
            className={`${props.id === props.isEdit ? "cursor-text focus:border-blue-900 focus:border-2" : "cursor-pointer"} overflow-hidden outline-none w-full h-full rounded-xl p-3 pl-8 touch-none`}
            value={Topic}
            readOnly={props.id !== props.isEdit}
          />
          <BsThreeDots
            onClick={() => props.setshow(props.id)}
            className="cursor-pointer absolute top-1/2 translate-y-[-50%] right-2"
            size={20}
          />
        </div>
      </form>
      {props.id === props.show && (
        <div
          ref={ref}
          className="p-1 rounded-xl absolute bg-red top-1/2 translate-y-[-50%] left-70 z-50 bg-gray-300 w-30 justify-between border-gray-300 "
        >
          <button
            onClick={() => props.deletefunc(props.id)}
            className="w-full flex items-center text-red-700 cursor-pointer p-2 rounded-xl hover:bg-red-400 gap-4 font-bold"
          >
            <MdOutlineDelete size={20} />
            <p>Delete</p>
          </button>
          <button
            onClick={() => {
              props.setisEdit(props.id);
              inputRef.current.focus();
            }}
            className="w-full flex items-center text-blue-700 cursor-pointer p-2 rounded-xl hover:bg-blue-400 gap-4 font-bold"
          >
            <FaEdit size={20} />
            <p>Rename</p>
          </button>
        </div>
      )}
    </div>
  );
};

export default Item;
