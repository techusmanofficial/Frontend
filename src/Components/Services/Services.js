import React from 'react'
import './Services.css'
import services_1 from '../../asserts/Fronted end/web development.png'
import services_2 from '../../asserts/Fronted end/video editting.png'

const Services = () => {
    return (
        <div className='services'>
            <div className='services-content'>
                <div className='headings'>
                    <h2>Our Services</h2>
                    <hr />
                    <p>get our services its very helpful for you and grow your bussiness</p>
                </div>
                <div className='main-content'>
                    <div className='services-boxes'>
                        <div className='services-container'>
                            <img src={services_1} alt='service image' />
                            <h2>Web Development</h2>
                            <p>Master the art of web development with our Complete Web Development Course! Learn HTML, CSS, JavaScript, and backend technologies to create stunning, responsive websites.</p>
                            <button>Get Now</button>
                        </div>
                        <div className='services-container'>
                            <img src={services_2} alt='service image' />
                            <h2>Video Editting</h2>
                            <p>Master the art of web development with our Complete Web Development Course! Learn HTML, CSS, JavaScript, and backend technologies to create stunning, responsive websites.</p>
                            <button>Get Now</button>
                        </div>
                    </div>
                    <button className='services-see-more'>See More</button>
                </div>
            </div>
        </div >
    )
}

export default Services