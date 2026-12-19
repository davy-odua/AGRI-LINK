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

                    {/* <div className='form-row'>
                        <label htmlFor="phone">Phone number</label>
                        <input type="text" id='phone' name='phone' placeholder='0700000000'/>                        
                    </div> */}

                    <div className='form-row' >
                        <label htmlFor="password">Password</label>
                        <input type="password" id='password' name='password' placeholder='At least 6 characters' />                        
                    </div>

                    {/* <div className='form-row' >
                        <label htmlFor="confirmPassword">Confirm password</label>
                        <input type="password" id='confirmPassword' name='confirmPassword' placeholder='Enter Your Password Again' />                        
                    </div> */}

                    <div className='form-row' >
                        <label htmlFor="user">I am a</label>
                        <select name="user" id="user">
                            <option value="farmer">Farmer</option>
                            <option value="buyer">Buyer</option>
                        </select>                      
                    </div>

                    {/* <div className="location">
                        <div className='location-col'>
                            <label htmlFor="county">County</label> <br />
                            <select name="county" id="county">
                                <option value="nakuru">Nakuru</option>
                            </select>
                        </div>

                        <div className='location-col'>
                            <label htmlFor="subCounty">Sub-County</label>
                            <select name="subCounty" id="subCounty">
                                <option value="rongai">Rongai</option>
                                <option value="njoro">Njoro</option>
                                <option value="naivasha">Naivasha</option>
                                <option value="molo">Molo</option>
                                <option value="nakuruTown">Nakuru Town</option>
                            </select>
                        </div>
                    </div> */}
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