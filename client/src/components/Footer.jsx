import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <>
    <div className="footer">
        <section className='footer-row space'>
            <div className="footer-col col-1">
                <h1>AGRILINK.</h1>
                <p>Connecting local harvests to local businesses. <br /> Fair prices. Fresh possibilities.</p>
                <h5>Rooted in Nakuru, Kenya</h5>
            </div>
            <div className="footer-col col-2">
                <h3>Explore</h3>
                <p>Marketplace</p>
                <p>Market prices</p>
                <p>How it works</p>
            </div>
            <div className="footer-col col-3">
                <h3>Get involved</h3>
                <p>Become a farmer</p>
                <p>Become a buyer</p>
                <p>My account</p>
            </div>
            <div className="footer-col col-4">
                <h3>Let’s talk</h3>
                <p>agrilink@gmail.com</p>
                <p>Contact details coming soon</p>
                <p>Made for our farming community</p>
            </div>
        </section>
        <div className='footer-line space'>
            <p className='footer-text'>© 2026 AGRILINK. All rights reserved.</p>
            <p>Better connections. Better livelihoods.</p>
        </div>
    </div>
    </>
  )
}

export default Footer;