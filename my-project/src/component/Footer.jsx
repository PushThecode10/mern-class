import React from 'react'
import { FaFacebook } from "react-icons/fa";

const Footer = () => {
  // cosnt today= new Date().toDateString() 
  return (
    <div className='ml-20'>
      <FaFacebook />

      
      {new Date().getUTCDate()} your Websites All Rights Reserved
    </div>
  )
}

export default Footer