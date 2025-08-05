import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Header() {

    const navigate = useNavigate()

  return (
    <header className='flex flex-row gap-2 h-20'>
        <button onClick={()=>navigate(-1)} className='bg-yellow-100 rounded-full w-12 h-12 p-2 flex justify-center items-center'>back</button>
        <Link to={"/"} className='bg-yellow-100 rounded-full w-12 h-12 p-2 flex justify-center items-center'>home</Link>
    </header>
  )
}
