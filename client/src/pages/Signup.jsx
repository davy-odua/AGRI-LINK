import React, { useState } from 'react'
import { assets } from '../assets/assets'
import './Signup.css'
import { Link, useNavigate } from 'react-router-dom'

const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000'

const Signup = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'farmer',
    county: 'Nakuru',
    subCounty: 'Rongai',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }
    if (!/^(?:\+?254|0)[17]\d{8}$/.test(formData.phone.replace(/[\s-]/g, ''))) {
      setError('Enter a valid Kenyan phone number, e.g. 0712345678')
      return
    }

    setLoading(true)
    try {
      const { confirmPassword, ...payload } = formData   // the server does not need confirmPassword
      const res = await fetch(`${backendUrl}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      })
      const data = await res.json()

      if (data.success) {
        navigate('/dashboard')
      } else {
        setError(data.message)
      }
    } catch (err) {
      setError('Could not reach the server. Please try again.')
    } finally {
      setLoading(false)
    }
  }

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

                <form onSubmit={handleSubmit}>
                    <div className='form-row'>
                        <label htmlFor="username">Full name or business name</label>
                        <input type="text" id='username' name='username' placeholder='e.g. Mary Muthoni'
                          value={formData.username} onChange={handleChange} required />
                    </div>

                    <div className='form-row'>
                        <label htmlFor="email">Email</label>
                        <input type="email" id='email' name='email' placeholder='example@gmail.com'
                          value={formData.email} onChange={handleChange} required />
                    </div>

                    <div className='form-row'>
                        <label htmlFor="phone">Phone number</label>
                        <input type="tel" id='phone' name='phone' placeholder='+254700000000'
                          value={formData.phone} onChange={handleChange} required />
                    </div>

                    <div className='form-row'>
                        <label htmlFor="password">Password</label>
                        <input type="password" id='password' name='password' placeholder='At least 6 characters'
                          value={formData.password} onChange={handleChange} minLength={6} required />
                    </div>

                    <div className='form-row'>
                        <label htmlFor="confirmPassword">Confirm password</label>
                        <input type="password" id='confirmPassword' name='confirmPassword' placeholder='Enter your password again'
                          value={formData.confirmPassword} onChange={handleChange} required />
                    </div>

                    <div className='form-row'>
                        <label htmlFor="role">I am a</label>
                        <select name="role" id="role" value={formData.role} onChange={handleChange}>
                            <option value="farmer">Farmer</option>
                            <option value="buyer">Buyer</option>
                        </select>
                    </div>

                    <div className="location">
                        <div className='location-col'>
                            <label htmlFor="county">County</label> <br />
                            <select name="county" id="county" value={formData.county} onChange={handleChange}>
                                <option value="Nakuru">Nakuru</option>
                            </select>
                        </div>

                        <div className='location-col'>
                            <label htmlFor="subCounty">Sub-County</label>
                            <select name="subCounty" id="subCounty" value={formData.subCounty} onChange={handleChange}>
                                <option value="Rongai">Rongai</option>
                                <option value="Njoro">Njoro</option>
                                <option value="Naivasha">Naivasha</option>
                                <option value="Molo">Molo</option>
                                <option value="Nakuru Town">Nakuru Town</option>
                            </select>
                        </div>
                    </div>

                    {error && <p className="error-message">{error}</p>}

                    <button type="submit" disabled={loading}>
                      {loading ? 'Creating account...' : 'Create my Account'}
                    </button>
                    <p>Already part of the community? <Link to='/login'>Log in</Link> </p>
                </form>
            </div>
        </section>
    </div>
    </>
  )
}

export default Signup;