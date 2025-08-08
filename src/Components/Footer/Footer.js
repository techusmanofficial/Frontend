import React from 'react'
import './Footer.css'
import facebook_icon from '../../asserts/Fronted end/facebook_icon.png'
import twitter_icon from '../../asserts/Fronted end/twitter_icon.png'
import linkedin_icon from '../../asserts/Fronted end/linkedin_icon.png'
import logo from '../../asserts/Fronted end/logo.png'
import { Link } from 'react-router-dom'

const Footer = () => {
    return (
        <div className='footer' id='footer'>
            <div className='footer-content'>
                <div className='footer-content-left'>
                    <img className='logo' src={logo} />
                    <p>DevWorlds Tv - uncovers the untold stories that shape our world, bringing powerful documentaries</p>
                    <div className='footer-social-icons'>
                        <img src={facebook_icon} />
                        <img src={twitter_icon} />
                        <img src={linkedin_icon} />
                    </div>
                </div>
                <div className='footer-content-center'>
                    <h2>Pages</h2>
                    <ul>
                        <li><Link to="/services">Services</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/privacy">Privacy Police</Link></li>
                        <li><Link to="/terms">Terms & Conditions</Link></li>
                        <li><Link to="/disclaimer">Disclaimer</Link></li>
                    </ul>
                </div>
                <div className='footer-content-right'>
                    <h2>GET IN TOUCH</h2>
                    <ul>
                        <li><i class="fa-solid fa-phone"></i> +92 310 0507268</li>
                        <li><i class="fa-solid fa-envelope"></i> usman228452@gmail.com</li>
                        <li><i class="fa-solid fa-location-dot"></i> Chak No 228, Toba Tek Singh</li>
                    </ul>

                </div>
            </div>
            <hr />
            <p className='footer-copyright'>
                © {new Date().getFullYear()} DevWorld's Tv - All rights reserved
            </p>
        </div>
    )
}

export default Footer