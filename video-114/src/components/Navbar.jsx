import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-indigo-900 justify-between text-white flex py-3'>
      <div className="logo">
        <span className='font-bold text-lg mx-8'>iTask</span>
      </div>
      <ul className="flex gap-8 mx-8">
        <li className='cursor-pointer hover:font-bold transition-all'>Home</li>
        <li className='cursor-pointer hover:font-bold transition-all'>Your Tasks</li>
      </ul>
    </nav>
  )
}

export default Navbar
