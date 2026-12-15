import React from 'react'
import {Link} from 'react-router-dom'
import "./Navbar.css"

const Navbar = () => {
  return (
    <>
    <nav className='navbar space'>
      <Link to="/" className='navbar-logo'>
        
        <h1> AGRILINK.</h1>
      </Link>
      <ul className='navbar-links'>
        <li><Link to="/marketplace">Marketplace</Link></li>
        <li><Link to="/how-it-works">How it works</Link></li>
        <li><Link to="/market-prices">Market prices</Link></li>
      </ul>
      <div className='navbar-actions'>
        <Link to="/cart" className='cart-link'>cart</Link>
        <Link to="/login" className='login-btn'>Log in</Link>
        <Link to="/signup" className='signup-btn'>Sign up</Link>
      </div>     
    </nav>

    {/* <div className="navbar space">
      <div className="logo">
        <Link to="/"><h1>AGRILINK.</h1></Link>
      </div>

      <div className="pages">
        <Link to="/">Marketplace</Link>
        <Link to="/">How it works</Link>
        <Link to="/">Market prices</Link>
      </div>

      <div className="auth">
        <Link to="/">cart</Link>
        <Link to="/">Log In</Link>
        <Link to="/">Sign In</Link>
      </div>

    </div> */}
    </>
  )
}

export default Navbar;