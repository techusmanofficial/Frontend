import React from 'react'
import './Services.css'
import services_1 from '../../asserts/Fronted end/web development.png'
import services_2 from '../../asserts/Fronted end/video editting.png'
import ServiceBox from '../../Components/ServiceBox/ServiceBox'

const Services = (props) => {

    const serviceData = [
        {
            id: '1',
            name: 'Web Devolopment ',
            description: 'Master the art of web development with our Complete Web Development Course! Learn HTML, CSS, JavaScript, and backend technologies to create stunning, responsive websites.',
            img: services_1,

        },

        {
            id: '1',
            name: 'Video Editting ',
            description: 'Master the art of web development with our Complete Web Development Course! Learn HTML, CSS, JavaScript, and backend technologies to create stunning, responsive websites.',
            img: services_2,

        },

        {
            id: '1',
            name: 'Web Devolopment ',
            description: 'Master the art of web development with our Complete Web Development Course! Learn HTML, CSS, JavaScript, and backend technologies to create stunning, responsive websites.',
            img: services_1,

        },

        {
            id: '1',
            name: 'Video Editting ',
            description: 'Master the art of web development with our Complete Web Development Course! Learn HTML, CSS, JavaScript, and backend technologies to create stunning, responsive websites.',
            img: services_2,

        },

        {
            id: '1',
            name: 'Web Devolopment ',
            description: 'Master the art of web development with our Complete Web Development Course! Learn HTML, CSS, JavaScript, and backend technologies to create stunning, responsive websites.',
            img: services_1,

        },

        {
            id: '1',
            name: 'Video Editting ',
            description: 'Master the art of web development with our Complete Web Development Course! Learn HTML, CSS, JavaScript, and backend technologies to create stunning, responsive websites.',
            img: services_2,

        },

    ]

    return (
        <div className='services-page'>
            <div className='services-page-content'>
                <div className='services-page-headings'>
                    <h2>Our Services</h2>
                    <hr />
                    <p>get our services its very helpful for you and grow your bussiness</p>
                </div>
                <div className='sp-main-content'>

                    {serviceData.map((item) => (
                        <ServiceBox
                            key={item.id} name={item.name} description={item.description} img={item.img}/>
                    ))}


                </div>
            </div>
        </div>
    )
}

export default Services