import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
    const [isOpen, setisOpen] = useState(false)
    function toggel(){
        if (isOpen) {
            setisOpen(false)
        }else{
            setisOpen(true)
        }
    }
    return <>
        <nav className='bg-gray-500 py-8 shadow  px-4   '>
            <div className="continer mx-auto xl:max-w-7xl">
                <div className='flex justify-between'>
                    <h1 className='font-bold text-3xl text-white items-center'>Start Framework</h1>
                    <div>
                        <ul className='hidden md:flex gap-4 text-white items-center'>
                           
                            <li>
                                <Link to='/about'>ABOUT</Link>
                            </li>
                            <li>
                                <Link to='/portfolio'>PORTFOLIO</Link>
                            </li>
                            <li>
                                <Link to='/contact'>Contact</Link>
                            </li>
                        </ul>

                        <svg onClick={toggel} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 block md:hidden">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                        </svg>

                    </div>
                </div>
                {isOpen? <ul className='flex flex-col items-end space-y-3 '>
                            
                            <li>
                                <Link to='/about'>ABOUT</Link>
                            </li>
                            <li>
                                <Link to='/portfolio'>PORTFOLIO</Link>
                            </li>
                            <li>
                                <Link to='/contact'>Contact</Link>
                            </li>
                        </ul>:null}
            </div>
        </nav>

    </>
}
