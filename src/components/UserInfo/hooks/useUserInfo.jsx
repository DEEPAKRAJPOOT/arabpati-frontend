import React, { useState } from 'react'

const useUserInfo = () => {
    const [isOpen, setIsOpen]=useState(true)
    const handleClose=()=>{
        setIsOpen(prev=>!prev)
    } 
  return{
    isOpen,
    handleClose
  }
}

export default useUserInfo