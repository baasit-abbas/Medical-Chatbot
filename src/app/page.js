"use client";

import HomeBtn from "@/Components/HomeBtn";
import Loader from "@/Components/Loader";
import { signOut, useSession } from "next-auth/react";

export default function Home() {
  const { data: session, status } = useSession();
  return (
    <div className="bg-linear-to-r from-blue-700 to-blue-400 h-screen flex justify-between items-center">
      <div className="flex flex-col leading-relaxed">
        <h2 className="font-bold text-gray-200 bg-linear-to-r from-blue-600 to-blue-500 pl-15 p-1 text-5xl">
          Expolre the future of
        </h2>
        <div className="pl-15 font-bold text-gray-300">
          <h1 className="text-8xl">Chatbots</h1>
          <h1 className="text-7xl">in Healthcare</h1>
        </div>
      </div>
      <div>
        {status === "loading" ? (
          <Loader />
        ) : status === "unauthenticated" ? (
          <HomeBtn name="Get Started?" href="/register" />
        ) : (
          <div className="flex flex-col gap-3 items-center">
            <HomeBtn name={`Chat with Medical Chatbot ${session?.user.name}`} href="/chat" />
            <button
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="px-4 py-3 bg-linear-to-r from-blue-300 to-blue-600 hover:from-blue-600 hover:to-blue-300 cursor-pointer rounded-xl"
            >
              Log Out
            </button>
          </div>
        )}
      </div>
      <div className="w-100 h-100 pr-18">
        <img className="rounded-full " src="/doctor.gif" alt="" />
      </div>
    </div>
  );
}
