import { useState } from 'react'
import Header from './Componets/header/header'
import Footer from './Componets/footer/Footer'
import { Outlet } from 'react-router-dom'
import UserContext from './context/UserContext'

function App() {

  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: "center", minHeight: '100vh', width: '100%' }}>
        <UserContext>

          <Header />
          <Outlet />
          <Footer />
        </UserContext>
      </div>
    </>
  )
}

export default App;
