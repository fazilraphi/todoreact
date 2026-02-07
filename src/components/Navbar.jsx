import React from 'react'

const Navbar = () => {
  return (
   <nav className="flex justify-between bg-slate-400 text-align-center py-2">
    <div>
        <h2 className="text-xl font-bold text-white mx-10">Tick-Tak-Tok</h2>
    </div>
    <ul className="flex gap-10 mx-10 align-center ">
        <li className="cursor-pointer hover:text-gray-200 hover:font-bold transition-all duration-300">
            Your Home
        </li>
        <li className="cursor-pointer hover:text-gray-200 hover:font-bold transition-all duration-300">
            Your Tasks
        </li>
    </ul>
   </nav>
  )
}

export default Navbar
