import React from 'react'

export default function Footer() {
  return <>
    <div className="py-10 text-center bg-gray-800">
      <div className='grid  md:grid-cols-3 gap-10'>
        <div className='text-white '>
          <h1 className='font-bold text-3xl pb-2'>LOCATION</h1>
          <h5>2215 John Daniel Drive</h5>
          <p className='pt-5'>Clark, MO 65243</p>
        </div >
        <div className='text-white'>
          <h1 className='font-bold text-3xl'>AROUND THE WEB</h1>
          <div className='flex justify-center mt-3 gap-3'>
  <div className='w-8 h-8 rounded-full border border-solid border-white flex items-center justify-center text-white'>
    <i className="fa-brands fa-facebook"></i>
  </div>
  <div className='w-8 h-8 rounded-full border border-solid border-white flex items-center justify-center text-white'>
    <i className="fa-brands fa-twitter"></i>
  </div>
  <div className='w-8 h-8 rounded-full border border-solid border-white flex items-center justify-center text-white'>
    <i className="fa-brands fa-linkedin"></i>
  </div>
  <div className='w-8 h-8 rounded-full border border-solid border-white flex items-center justify-center text-white'>
    <i className="fa-solid fa-globe"></i>
  </div>
</div>

        </div>
        <div className='text-white'>
          <h1 className='font-bold text-3xl pb-3'>ABOUT FREELANCER</h1>
          <h5>Freelance is a free to use, licensed Bootstrap theme created by Route</h5>

        </div>

      </div>
    </div>
    <div className='bg-gray-950 py-5'>
      <p className='text-white text-center'>Copyright © Your Website 2021</p>
    </div>
  </>
}
