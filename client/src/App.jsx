import React from 'react'
import './App.css'
import Home from './pages/Home.jsx'
import {Routes, Route} from 'react-router-dom'
import Topbar from './components/TopBar.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'


const App = () => {
  return (
    <>
    <Topbar/>
    <Navbar/>
    {/* Any component outside <routes> stay visible on every page */}
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/signup" element={<Signup/>} />
    </Routes>
    <Footer/>
    </>
  )
}

export default App;
