import { useState } from 'react'
import Header from './LayOut/Header'
// fixed
import Footer from './LayOut/Footer'
import { Outlet } from 'react-router-dom'
import UserContext from './context/UserContext'
import ScrollToTop from './ScrollToTop'

function App() {

  return (
    <>
      <div className="flex flex-col items-center min-h-screen w-full">
        <UserContext>
          <ScrollToTop />
          <Header />
          <Outlet />
          <Footer />
        </UserContext>
      </div>
    </>
  )
}

export default App;
