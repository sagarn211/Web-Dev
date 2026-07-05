"use client"
import React, {useState} from 'react'
import Link from 'next/link'
import { useSession, signIn, signOut } from "next-auth/react"

const Navbar = () => {
  const { data: session } = useSession()
 
     const [showdropdown, setshowdropdown] = useState(false) 
  
 
  return (
    <nav className='bg-gray-900 shadow-xl shadow-white text-white flex justify-between items-center px-4 md:h-16'>

      <Link className="logo font-bold text-lg flex justify-center items-center" href={"/"}>
        <img className='invertImg' src="/tea.gif" width={44} alt="" />
        <span className='text-xl md:text-base my-3 md:my-0'>Get Me a Chai!</span>
      </Link>

      <div className='relative'>
        {session && <><button onClick={()=> setshowdropdown(!showdropdown)} id="dropdownHoverButton" data-dropdown-toggle="dropdownHover" data-dropdown-trigger="hover" className=" mx-4 inline-flex items-center justify-center text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none rounded-lg text-sm" type="button">
          Welcome {session.user.email}
          <svg className="w-4 h-4 ms-1.5 -me-0.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 9-7 7-7-7" /></svg>
        </button>

          <div id="dropdownHover" className={`z-10 ${showdropdown?"":"hidden"} absolute left-[115px] bg-neutral-primary-medium bg-gray-600  rounded-lg  shadow-lg w-44`}>
            <ul className="p-2 text-sm text-body font-medium" aria-labelledby="dropdownHoverButton">
              <li>
               <Link href="/dashboard" className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium   hover:bg-gray-100 dark:hover:bg-gray-500 dark:hover:text-white hover:text-heading rounded">Dashboard</Link>
              </li>
              <li>
               <Link href={`/${session.user.name}`} className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium   hover:bg-gray-100 dark:hover:bg-gray-500 dark:hover:text-white hover:text-heading rounded">Your Page</Link>
              </li>
              <li>
               <Link href="#" onClick={()=> {signOut()}} className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium   hover:bg-gray-100 dark:hover:bg-gray-500 dark:hover:text-white hover:text-heading rounded">Sign out</Link>
              </li>
            </ul>
          </div></>

        }
        {/* {session && <Link href={"/dashboard"}>
          <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2" >Dashboard</button>
        </Link>}
        {session &&
          <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2" onClick={() => { signOut() }} >Logout</button>
        } */}
        {!session &&
          <Link href={"/login"}>
            <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2" >Login</button>
          </Link>
        }

      </div>

    </nav>
  )
}

export default Navbar
