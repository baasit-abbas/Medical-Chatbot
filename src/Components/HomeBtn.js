"use client"
import { useRouter } from 'next/navigation'
import React from 'react'

const HomeBtn = (props) => {
    const router = useRouter()
  return (
    <button
          onClick={() => {
            router.push(props.href);
          }}
          className="md:px-8 md:py-7 px-4 py-3 rounded-full font-bold text-xl bg-linear-to-r from-blue-600 to-blue-300 cursor-pointer hover:from-blue-300 hover:to-blue-600"
        >
          {props.name}
    </button>
  )
}

export default HomeBtn
