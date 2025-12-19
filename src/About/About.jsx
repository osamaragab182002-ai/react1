import React from 'react'

export default function About() {
  return <>
    <div className="px-38 h-[75vh] bg-[rgb(26,188,156)]  gap-8 flex flex-col justify-center items-center ">
       <div className='text-center'>
    <h1 className='font-bold text-5xl uppercase text-center mt-8 relative  after:w-20 after:h-1 after:bg-white after:end-[56%] after:bottom-[-70%] after:absolute 
    before:absolute before:w-20 before:h-1 before:bg-white before:start-[56%] before:bottom-[-70%] text-white'>about component</h1>
     <i class="fa-solid fa-star pt-6   text-white   "></i></div>
      <div className='grid md:grid-cols-2 gap-8 px-6 text-white'>
        <div>
          <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
        </div>
        <div>
          <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
        </div>
      </div>
    </div>




  </>
}
