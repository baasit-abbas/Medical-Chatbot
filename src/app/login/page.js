"use client";
import FormBtn from "@/Components/FormBtn";
import FormInput from "@/Components/FormInput";
import Loader from "@/Components/Loader";
import { signIn } from "next-auth/react";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { FaGithub } from "react-icons/fa";

const Page = () => {
  const [Username, setUsername] = useState("");
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");
  const [isLoading, setisLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      username: Username,
      email: Email,
      password: Password,
    };
    setisLoading(true);
    const res = await signIn("credentials", {
      callbackUrl: "/",
      ...data});
    setisLoading(false);
    if (res) {
      toast.success("Logged In Successfully");
    } else {
      toast.error("Invalid Username , Email or Password");
    }
    setUsername('')
    setEmail('')
    setPassword('')
  };

  const handleGithub = async () => {
    setisLoading(true)
    await signIn('github',{callbackUrl:'/'})
  }

  return (
    <div className="flex flex-col items-center justify-center gap-5 bg-gray-300 h-screen md:p-0 p-1">
      <h1 className="md:text-6xl text-4xl font-bold text-slate-700">
        Enter Your Credentials
      </h1>
      <form
        className="md:w-[60%] w-full border-2 rounded-md border-purple-400 p-3 flex flex-col md:gap-4 gap-6 items-center"
        onSubmit={handleSubmit}
      >
        <FormInput
          name="Username"
          type="text"
          setter={setUsername}
          getter={Username}
        />
        <FormInput name="Email" type="email" setter={setEmail} getter={Email} />
        <FormInput
          name="Password"
          type="password"
          setter={setPassword}
          getter={Password}
        />
        {isLoading ? <Loader /> : <FormBtn />}
      </form>
      <div className="relative w-80 bg-gray-800 hover:bg-gray-700 cursor-pointer rounded-full transition-all  duration-300 active:scale-[0.95]">
        <button
        onClick={handleGithub}
        className="w-full py-3 cursor-pointer"
      >
        Continue With GitHub
      </button>
      <FaGithub size={25} className="absolute top-3 left-3 cursor-pointer  text-gray-300 hover:text-gray-200"/>

      </div>
      <p className="font-bold text-lg text-slate-700">
        Create an Account?{" "}
        <a
          className="text-slate-800 hover:underline hover:text-blue-500"
          href="/register"
        >
          Register
        </a>
      </p>
    </div>
  );
};

export default Page;
