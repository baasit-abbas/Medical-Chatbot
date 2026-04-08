"use client"
import React, { useState } from 'react'
import { BsThreeDots } from "react-icons/bs";

const Item = (props) => {
  const [Topic, setTopic] = useState(props.name)
  const handleSubmit = (e) => {
    e.preventDefault()
    props.editfunc(props.id,Topic)
  } 
  return (
    <form onSubmit={handleSubmit}>
      <div  className={`cursor-pointer ${props.id === props.currTopic ? 'bg-blue-600':'bg-blue-500'}  p-2 rounded-xl flex items-center justify-between`}>
        <input
        onClick={() => props.func(props.id)}
        onChange={(e) => setTopic(e.target.value)}
        type="text"
        className='w-[95%] overflow-hidden cursor-pointer'
        value = {Topic} 
        disabled
        />
        <BsThreeDots className='cursor-pointer' size={20} />
      </div>
    </form>

  )
}

export default Item
