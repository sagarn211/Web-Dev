import React from 'react'

const Navbar = () => {
  return (
    <nav className="bg-slate-800  text-white">
      <div className="mycontainer  flex justify-between item-center py-3 px-4 h-14">
        <div className="logo font-bold text-xl">
            <span className='text-green-500'> &lt;</span>
            Pass
            <span className='text-green-500'>OP/&gt;</span>
            </div>
      {/* <ul>
        <li className='flex gap-4'>
            <a className="hover:font-bold" href="/">Home</a>
            <a className="hover:font-bold" href="/">About</a>
            <a className="hover:font-bold" href="/">Contact</a>
        </li>
      </ul> */}
      <button className='relative text-white bg-green-700 rounded-full flex  justify-center  ring-white ring-1 '>
        <img className='invert py-1 w-10 px-2' src="/icons/github.svg" alt="github logo" />
        <span className='font-bold px-2 py-1'>Github</span>
      </button>
      </div>
    </nav>
  )
}

export default Navbar
