import React from 'react'

export default function Contact() {
  return<>
  <div className="container mx-auto">
    <div className='text-center'>
    <h1 className='font-bold text-4xl uppercase text-center mt-8 relative  after:w-20 after:h-1 after:bg-blue-700 after:end-[52%] after:bottom-[-83%] after:absolute 
    before:absolute before:w-20 before:h-1 before:bg-blue-700 before:start-[52%] before:bottom-[-83%]'>conatct section</h1>
     <i class="fa-solid fa-star pt-6      "></i></div>
   <form className=" p-6  mx-auto gap-4 flex flex-col items-center justify-center">       
        <label 
          htmlFor="userName"
          className=" mb-2 text-white  ">     
        </label>
        <input
          type="text" id="userName" name="user" className=" w-full lg:w-[45%] px-3 py-2 rounded shadow shadow-blue-400 focus:outline-none 
    focus:border-none" placeholder="userName"
        />
              <label 
          htmlFor="userAge"
          className=" mb-2 text-white  ">     
        </label>
        <input
          type="number" id="userAge" name="user" className=" w-full lg:w-[45%] px-3 py-2 rounded shadow shadow-blue-400 focus:outline-none 
    focus:border-none" placeholder="userAge"
        />
            <label 
          htmlFor="userEmail"
          className=" mb-2 text-white  ">     
        </label>
        <input
          type="email" id="userEmail" name="Email" className=" w-full lg:w-[45%] px-3 py-2 rounded shadow shadow-blue-400 focus:outline-none 
    focus:border-none" placeholder="userEmail"
        />
            <label 
          htmlFor="userpassWord"
          className=" mb-2 text-white  ">     
        </label>
        <input
          type="password" id="userpassWord" name="user" className=" w-full lg:w-[45%] px-3 py-2 rounded shadow shadow-blue-400 focus:outline-none 
    focus:border-none" placeholder="userpassword"
        />

        <button className='btn bg-green-800 rounded-md text-white cursor-pointer p-2'>send Massege</button>
      </form>
  
  </div>
  
  </>
}
