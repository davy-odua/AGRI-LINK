import React from 'react'
import './Login.css'
import { assets } from '../assets/assets'

const Login = () => {
  return (
    <>
    <div className="login">
        <section className='login-section space'>
            <div className="login-left">
                <h1>AL</h1>
                <h3>YOUR NEXT CHAPTER STARTS HERE</h3>
                <h2>Local connections.<br />Lasting growth.</h2>
                <p>Join a community making the bean market work better for everyone in <br /> Nakuru County.</p>
                <h4>Fair prices. Real people. Better business.</h4>
                <img src={assets.farmer} alt="" />
            </div>
            <div className="login-right">
                <h2>Welcome back.</h2>
                <h3>Sign in to your AGRILINK account.</h3>

                <form action="">
                    <div>
                        <label htmlFor="">Email:</label>
                        <input type="text" placeholder='example@gmail.com' />                        
                    </div>
                    <div>
                        <label htmlFor="">Email:</label>
                        <input type="text" placeholder='example@gmail.com' />                        
                    </div>
                    <div>
                        <label htmlFor="">Email:</label>
                        <input type="text" placeholder='example@gmail.com' />                        
                    </div>
                    <h4>Forgot password?</h4>
                    <button>Sign in</button>
                    <p>New to AGRILINK? <span>Create an account</span></p>
                </form>
            </div>
        </section>
    </div>
    </>
  )
}

export default Login;