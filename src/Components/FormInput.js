"use client";
import React, { useState } from "react";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";

const FormInput = (props) => {
  const [isShow, setisShow] = useState(false);
  return (
    <div className="text-slate-700 font-bold flex flex-col gap-1 text-2xl relative w-full">
      {props.type === "password" && (
        <div onClick={() => setisShow(!isShow)} className="absolute top-13 right-3 cursor-pointer">
          {!isShow ? <FaEye size={25} /> : <FaEyeSlash size={25} />}
        </div>
      )}
      <label htmlFor={props.name}>
        {props.name}:
      </label>
      <input
        onChange={(e) => props.setter(e.target.value)}
        id={props.name}

        type={
          props.type === "password"
            ? isShow
              ? "text"
              : "password"
            : props.type
        }
        value={props.getter}
        placeholder={`Enter ${props.name}`}
        className="rounded-md w-full p-3 pr-14 border-2 border-purple-400 placeholder:text-slate-500 text-slate-800 text-lg"
        required
      />
    </div>
  );
};

export default FormInput;
