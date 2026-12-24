import React from 'react'
import { assets } from '../assets/assets'
import './Signup.css'
import { Link } from 'react-router-dom'

const Signup = () => {
  return (
    <>
    <div className="signup">
        <section className='signup-section space'>
            <div className="signup-left">
                <h1>AL</h1>
                <h3>YOUR NEXT CHAPTER STARTS HERE</h3>
                <h2>Local connections.<br />Lasting growth.</h2>
                <p>Join a community making the bean market work better for everyone in Nakuru County.</p>
                <h4>Fair prices. Real people. Better business.</h4>
                <img src={assets.farmer} alt="" />
            </div>
            <div className="signup-right">
                <h2>Let’s grow together.</h2>
                <h3>Create your free AGRILINK account.</h3>

                <form action="">
                    <div className='form-row'>
                        <label htmlFor="username">Full name or business name</label>
                        <input type="text" id='username' name='username' placeholder='.eg. Mary Muthoni'/>                        
                    </div>

                    <div className='form-row'>
                        <label htmlFor="email">Email</label>
                        <input type="email" id='email' name='email' placeholder='example@gmail.com'/>                        
                    </div>

                    <div className='form-row' >
                        <label htmlFor="password">Password</label>
                        <input type="password" id='password' name='password' placeholder='At least 6 characters' />                        
                    </div>

                    <button>Create my Account</button>
                    <p>Already part of the community? <Link to='/login'>Log in</Link> </p>  
                </form>
            </div>
        </section>
    </div>
    </>
  )
}

export default Signup;