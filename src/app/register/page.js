"use client";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { API } from "../lib/auth_client";
import FormInput from "@/Components/FormInput";
import FormBtn from "@/Components/FormBtn";
import Loader from "@/Components/Loader";
import { signIn } from "next-auth/react";

const Page = () => {
  const [Username, setUsername] = useState("");
  const [Email, setEmail] = useState("");
  const [Passowrd, setPassowrd] = useState("");
  const [Confirm, setConfirm] = useState("");
  const [isLoading, setisLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (Passowrd !== Confirm) {
      toast.error("Passwords do not match");
      return;
    }
    const data = {
      username: Username,
      email: Email,
      password: Passowrd,
    };
    setisLoading(true);
    let res;
    try{
      res = await API.post("/api/auth/register", data);
    }
    catch (error){
      toast.error(error)
    }
    if (res.error) {
      toast.error(res.error);
    }
    else{
      await signIn('credentials',{callbackUrl:'/',...data})
      toast.success(res.message);
    }
    setUsername("");
    setEmail("");
    setPassowrd("");
    setConfirm("");
    setisLoading(false)
  };

  return (
    <div className="bg-amber-50 flex flex-col items-center justify-center gap-10 w-full h-screen">
      <h1 className="font-bold md:text-6xl text-4xl text-slate-700 md:w-[60%] w-full text-center">
        Create Your Account
      </h1>
      <form
        onSubmit={handleSubmit}
        className="login border-2 border-slate-300 rounded-md p-4 md:w-[60%] w-full flex flex-col md:gap-2 gap-6 items-center"
      >
        <FormInput
          name={"Username"}
          type="text"
          setter={setUsername}
          getter={Username}
        />
        <FormInput
          name={"Email"}
          type="email"
          setter={setEmail}
          getter={Email}
        />
        <FormInput
          name={"Passowrd"}
          type="password"
          setter={setPassowrd}
          getter={Passowrd}
        />
        <FormInput
          name={"Confirm Passowrd"}
          type="password"
          setter={setConfirm}
          getter={Confirm}
        />
        {!isLoading ? (
          <FormBtn />
        ) : (
          <Loader />
        )}
      </form>
      <p className="font-bold text-lg text-slate-700">
        Already have an Account? {" "}
        <a
          className="text-slate-900 hover:underline hover:text-blue-500"
          href="/login"
        >
          Log In
        </a>
      </p>
    </div>
  );
};

export default Page;
