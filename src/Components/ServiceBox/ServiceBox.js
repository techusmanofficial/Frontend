import React from 'react'
import './ServiceBox.css'

const ServiceBox = (props) => {

    const {name, description, img} = props

    return (
        <div className='services-box-container'>
            <img src={img} alt='service image' />
            <h2>{name}</h2>
            <p>{description}</p>
            <button>Get Now</button>
        </div>
    )
}

export default ServiceBox