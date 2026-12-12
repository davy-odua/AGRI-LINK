import React from 'react'
import './App.css'
import Home from './pages/Home.jsx'
import {Routes, Route} from 'react-router-dom'


const App = () => {
  return (
    <>
    {/* Any component outside <routes> stay visible on every page */}
    <Routes>
      <Route path="/" element={<Home/>} />
    </Routes>
    </>
  )
}

export default App;
