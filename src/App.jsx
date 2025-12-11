import { useState } from 'react'
import './App.css'
import Home from './pages/Home/Home'
import Login from './pages/Login/Login'
import Register from './pages/Login/Register'
import Profile from './pages/Profile/Profile'
import Cart from './pages/Cart/Cart'
import Product from './pages/Product/Product'
import Contact from './pages/Contact/Contact'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './providers/AuthProvider'
function App() {
  return (
    <>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<Home/>} />
            <Route path='/login' element={<Login/>} />
            <Route path='/register' element={<Register/>} />
            <Route path='/profile' element={<Profile/>} />
            <Route path='/cart' element={<Cart/>} />
            <Route path='/products' element={<Product/>} />
            <Route path='/contact' element={<Contact/>} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </>
  )
}

export default App
