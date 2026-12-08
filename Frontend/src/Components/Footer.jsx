import React from 'react'

function Footer() {
  return (
    
<footer className="w-full bg-yellow-500/90 text-gray-400 border-t border-gray-800">
  <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">

    <p className="text-sm text-black text-center sm:text-left">
      &copy; {new Date().getFullYear()} All Rights Reserved.
    </p>

    <p className="text-sm text-black text-center">
      Designed & Developed by{" "}
      <span className="text-black font-bold hover:text-blue-400 transition-colors duration-300 cursor-pointer">
        Abhinandan Shukla
      </span>
    </p>

  </div>
</footer>

  )
}

export default Footer