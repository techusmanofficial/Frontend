import React from 'react'
import './BlogsBox.css'

const BlogsBox = (props) => {

    const {title, description, date, comments, category, img}  = props

    return (

            <div className='blogs-box-container'>
                <div className='blogs-box-container-image'>
                    <img src={img} alt='blog-image' />
                </div>
                <div className='blogs-box-container-content'>
                    <h2>{title}</h2>
                    <p>{description}</p>
                    <div className='blogs-box-container-dates'>
                        <p><i class="fa-solid fa-calendar-days"></i>{date}</p>
                        <p><i class="fa-regular fa-folder"></i>{category}</p>
                        <p><i class="fa-regular fa-comment"></i>{comments}</p>
                    </div>
                </div>
            </div>
    )
}

export default BlogsBox