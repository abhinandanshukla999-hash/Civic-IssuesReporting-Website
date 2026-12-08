import React from 'react'
import Nav from './Nav'
import Footer from './Footer'
import Profile from './Profile'
function Home() {
  return (
    <div>
         <Nav/>
         
         <main>
            <Profile/>
         </main>
         
         <Footer/>

    </div>
  )
}

export default Home