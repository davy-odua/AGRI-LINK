import React from 'react'
import './Home.css'
import { assets } from '../assets/assets.js'

const Home = () => {
  return (
    <>
    <div className="home">
      <section className='home-intro space'>
        <div className="intro-left">
          <p>ROOTED IN NAKURU. GROWING TOGETHER.</p>
          <h1>Sell beans <br /> directly. Get a <br /> fair price.</h1>
          <h4>We connect Nakuru’s small-scale farmers with retailers <br /> and wholesalers. No middlemen. Just good business.</h4>
          <div className="intro-btn">
            <button className='green-btn'>I am a farmer</button>
            <button>I am a buyer</button>
          </div>
        </div>
        <div className="intro-right">
          <img src={assets.farmer} alt="" />
        </div>
      </section>
    </div>
    </>
  )
}

export default Home;