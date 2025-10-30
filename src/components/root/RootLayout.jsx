import React from 'react'
import Menu from '../menu/Menu'
import { Outlet } from 'react-router-dom'
import Footer from '../footer/Footer'

const RootLayout = () => {
  return (
    <div>
      <Menu/>
      <Outlet/>
      <Footer/>
    </div>
  )
}

export default RootLayout