import React from 'react'

const NavBar = () => {
  return (
    <nav className='flex justify-around bg-blue-900 text-white py-2 px-4'>
        <div className="logo">
            <span className="font-bold text-xl mx-9">Task Manager</span>
        </div>
        <ul className="flex gap-8">
            <li className='cursor-pointer hover:font-bold transition-all'>Home</li>
            <li className='cursor-pointer hover:font-bold transition-all'>Your Tasks</li>
        </ul>
    </nav>
  )
}

export default NavBar
