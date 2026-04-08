"use client";
import React from "react";

const User = (props) => {
  return (
    <div className="self-end flex items-center gap-2">
      <p className="p-2 rounded-xl bg-blue-500">
        {props.name}
      </p>
      :<img className="w-13 h-13 rounded-full" src="/user.gif" alt="" />
    </div>
  );
};

export default User;
