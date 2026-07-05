import React from 'react'

const Username = ({ params }) => (
  <>
    <div className='cover w-full bg-red-50 relative'>
      <img className='object-cover w-full h-[470]' src="https://c10.patreonusercontent.com/4/patreon-media/p/campaign/4842667/452146dcfeb04f38853368f554aadde1/eyJ3IjoxNjAwLCJ3ZSI6MX0%3D/19.gif?token-hash=8oNeKR-txy9maj86Mg6TZk0uUWJdK38rOvuqPUmlOEY%3D&token-time=1767484800" alt="" />
      <div className='absolute -bottom-20 right-[46%] border-2 border-black  rounded-full'>
        <img className='rounded-full' width={142} height={142} src="https://i.etsystatic.com/45893541/r/il/545bc4/6453954482/il_fullxfull.6453954482_q062.jpg" alt="" />
      </div>
    </div>
    <div className="info flex flex-col justify-center items-center my-24 gap-2">
      <div className='font-bold text-lg'>
      @{params.username}Codewithharry
      </div>
      <div className='text-slate-400'>
        Creating Animated art for VTT's
      </div>
      <div className='text-slate-400'> 
 9145 members . 85 posts . $15,450/release
      </div>
      <div className="payment flex gap-3 w-[80%] mt-10">
        <div className="supporters w-1/2 bg-slate-900 rounded-lg text-white p-10">
        {/* Show list of all the supporters as a leaderboard */}
        <h2 className='text-2xl font-bold my-5'>Supporters</h2>
        <ul className='mx-5 text-lg'>
          <li className='my-2'>Shubham donated $30 with a message " "</li>
          <li className='my-2'>Shubham donated $30 with a message " "</li>
          <li className='my-2'>Shubham donated $30 with a message " "</li>
          <li className='my-2'>Shubham donated $30 with a message " "</li>
          <li className='my-2'>Shubham donated $30 with a message " "</li>
          <li className='my-2'>Shubham donated $30 with a message " "</li>
          <li className='my-2'>Shubham donated $30 with a message " "</li>
        </ul>
        </div>
        <div className="makepayment w-1/2 bg-slate-900 rounded-lg text-white p-10">
      <h2 className='text-2xl font-bold my-5'>Make Payment</h2>
      <div className=' flex flex-col gap-2'>
      <input type="text" className='w-full p-3 rounded-lg bg-slate-800 ' placeholder='Enter Name' />
      <input type="text" className='w-full p-3 rounded-lg bg-slate-800 ' placeholder='Enter Message' />

      <input type="text" className='w-full p-3 rounded-lg bg-slate-800 ' placeholder='Enter Amount' />
      {/* <button className='bg-slate-800 p-3 rounded-lg cursor-pointer'>Pay</button> */}
      <button className="bg-gradient-to-br from-purple-600 to-blue-500 text-white hover:bg-gradient-to-bl focus:ring-blue-300 dark:focus:ring-blue-800 p-3 rounded-lg cursor-pointer">
     Pay
      </button>
      </div>
      {/* Or choose for this amounts */}
      <div className='flex gap-2 mt-5'>
       <button className='bg-slate-800 p-3 rounded-lg cursor-pointer'>Pay $10</button>
       <button className='bg-slate-800 p-3 rounded-lg cursor-pointer'>Pay $20</button>
       <button className='bg-slate-800 p-3 rounded-lg cursor-pointer'>Pay $30</button>
      </div>
        </div>
      </div>
    </div>
  </>
)

export default Username
