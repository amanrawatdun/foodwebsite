import React, { useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import { Route, Routes, useLocation, } from 'react-router-dom'
import Cart from './pages/Cart/Cart'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder'
import Home from './pages/Home/Home'
import Footer from './components/Footer/Footer'
import Loginpopup from './components/LoginPopup/Loginpopup'
import Admin from './Admin/Admin'
import Add from './pages/Add/Add'
import List from './pages/List/List'
import MyOrders from './pages/MyOrders/MyOrders'
import Order from './pages/Order/Order'



const App = () => {

  const [showlogin, setShowLogin] = useState(false)
  const location = useLocation();

  const hideNavbarFooter = ['/add','/order' , '/list' , '/admin'];

  return (
    <>
    
      {showlogin ? <Loginpopup setShowLogin={setShowLogin} /> : <></>}
      <div className='app'>
      {!hideNavbarFooter.includes(location.pathname)&&(<Navbar setShowLogin={setShowLogin} />)}
      
      <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/admin' element={<Admin />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/orders' element={<PlaceOrder />} />
          <Route path='/myorders' element={<MyOrders />} />
          <Route path='/add' element={<Admin><Add /></Admin>} />
          <Route path='/list' element={<Admin><List /></Admin>} />
          <Route path='/order' element={<Admin><Order /></Admin>} />
       
        </Routes>
      </div>
      {!hideNavbarFooter.includes(location.pathname)&&(<Footer />)}
      
    </>
  )
}

export default App