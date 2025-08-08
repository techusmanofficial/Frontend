import React from 'react';
import './ContactUs.css';
import motionBG from '../../asserts/Fronted end/motion bg.mp4'


const ContactUs = () => {
    return (
        <div className="contact-us">
                        <video className='video' src={motionBG} autoPlay muted loop></video>
        
            <div className="contact-form">
                <h2>Contact Us</h2>
                <form>
                    <div className="form-group">
                        <label htmlFor="name">Name</label>
                        <input type="text" id="name" placeholder="Enter your name" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" placeholder="Enter your email" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="message">Message</label>
                        <textarea id="message" placeholder="Write your message" rows="5"></textarea>
                    </div>
                    <button type="submit">Submit</button>
                </form>
            </div>
            <div className="contact-details">
                <h2>Get in Touch</h2>
                <p><strong><i className='fa fa-phone'></i></strong>  +92 310 0507268</p>
                <p><strong><i className='fa fa-envelope'></i></strong> usman228452@gmail.com</p>
                <p><strong><i className='fa fa-marker'></i></strong>Muhala Tufail Nagar, Toba Tek Singh</p>
                <p>Follow Us</p>
                <div className="social-icons">
                    <i className="fa fa-facebook"></i>
                    <i className="fa fa-linkedin"></i>
                    <i className="fa fa-instagram"></i>
                </div>
            </div>
        </div>
    );
};

export default ContactUs;
