"use cleint";
import React from "react";

const FormBtn = (props) => {
  return (
    <button
      type="submit"
      className="p-3 bg-purple-600 hover:bg-purple-500 transition-all duration-300 active:scale-[0.95] rounded-full font-bold text-lg cursor-pointer w-full"
    >
      {props.name || 'Submit'} 
    </button>
  );
};

export default FormBtn;
