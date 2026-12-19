import React from 'react'
import './Dashboard.css'
import { assets } from '../assets/assets'

const Dashboard = () => {
  return (
    <>
    <div className="dashboard">
        <section className='dashboard-intro space'>
            <div className="dashboard-left">
                <p>ROOTED IN NAKURU. GROWING TOGETHER. DASHBOARD </p>
                <h1>Sell beans <br /> directly. Get a <br /> fair price.</h1>
                <h4>We connect Nakuru’s small-scale farmers with retailers <br /> and wholesalers. No middlemen. Just good business.</h4>
                <div className="dashboard-btn">
                    <button className='green-btn'>I am a farmer</button>
                    <button>I am a buyer</button>
                </div>
            </div>

            <div className="dashboard-right">
                <img src={assets.farmer} alt="" />
            </div>
        </section>
    </div>
    </>
  )
}

export default Dashboard;