"use client";
import React from "react";

const Bot = (props) => {
  return (
    <div className=" flex items-center gap-2">
      <img className="w-13 h-13 rounded-full" src="/doctor.gif" alt="" />:
      <div className="p-2 rounded-xl bg-blue-700">
        {props.name}
      </div>
    </div>
  );
};

export default Bot;
