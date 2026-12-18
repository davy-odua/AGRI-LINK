import React from 'react'
import { assets } from '../assets/assets'
import './Login.css'
import { Link } from 'react-router-dom'

const Login = () => {
  return (
    <>
    <div className="login">
        <section className='login-section space'>
            <div className="login-left">
                <h1>AL</h1>
                <h3>YOUR NEXT CHAPTER STARTS HERE</h3>
                <h2>Local connections.<br />Lasting growth.</h2>
                <p>Join a community making the bean market work better for everyone in Nakuru County.</p>
                <h4>Fair prices. Real people. Better business.</h4>
                <img src={assets.farmer} alt="" />
            </div>
            <div className="login-right">
                <h2>Welcome back.</h2>
                <h3>Sign in to your AGRILINK account.</h3>

                <form action="">
                    <div className='form-row'>
                        <label htmlFor="email">Email</label>
                        <input type="email" id='email' name='email' placeholder='example@gmail.com'/>                        
                    </div>
                    <div className='form-row' >
                        <label htmlFor="password">Password</label>
                        <input type="password" id='password' name='password' placeholder='At least 6 characters' />                        
                    </div>
                    <div className='form-row' >
                        <label htmlFor="user">Sign in as</label>
                        <select name="user" id="user">
                            <option value="farmer">Farmer</option>
                            <option value="buyer">Buyer</option>
                        </select>                      
                    </div>
                    <h4>Forgot password?</h4>
                    <button>Sign in</button>

                    <p>New to AGRILINK? <Link to='/signup'>Create an account</Link> </p>
                </form>
            </div>
        </section>
    </div>
    </>
  )
}

export default Login;