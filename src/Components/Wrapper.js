"use client"
import React from 'react'
import {SessionProvider} from "next-auth/react"
import { ToastContainer } from 'react-toastify'
const Wrapper = ({children}) => {
  return (
    <SessionProvider>
        {children}
        <ToastContainer />
    </SessionProvider>
  )
}

export default Wrapper
