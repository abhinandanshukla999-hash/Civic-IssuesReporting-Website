
import React from 'react'
import { Link, NavLink } from 'react-router-dom'

function Nav() {
    return (
        <div>
            <ul className="flex items-center gap-8   px-0 py-4  bg-gradient-to-br from-white-300 justify-center bg">

                <li id="home">
                    <NavLink
                        to="/home"
                        className="text-[#faffff] font-bold inline-block border border-blue-900 rounded-xl bg-yellow-500 px-6
                        bg-from-red-200 to-blue-900 
                        animations-all duration-300 ease-in-out
                        hover:text-red-700 
                        hover:scale-110 py-1 cursor-pointer"

                    >
                        Home
                    </NavLink>
                </li>

                <li id="report">
                    <NavLink
                        to="/report"
                        className="text-[#faffff] font-bold inline-block border border-red-900 rounded-xl bg-yellow-500 px-6
                        bg-from-red-200 to-blue-900 
                        animations-all duration-300 ease-in-out
                        hover:text-blue-600 
                        hover:scale-110 cursor-pointer py-1"
                    >
                        Complaint/Report
                    </NavLink>
                </li>

                <li id="about">
                    <NavLink
                        to="/about"
                        className="text-white font-bold inline-block border border-red-900 rounded-xl bg-yellow-500 px-6
                        bg-from-red-200 to-blue-900 
                        animations-all duration-300 ease-in-out
                        hover:text-red-600 
                        hover:scale-110 cursor-pointer py-1"
                    >
                        About
                    </NavLink>
                </li>

            </ul>
        </div>
    )
}

export default Nav
