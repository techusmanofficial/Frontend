import React from 'react'
import './ReviewsBox.css'
import rating_star from '../../asserts/Fronted end/rating_starts.png'

const ReviewsBox = (props) => {

    const {author, authorPic, review, date} = props

    return (

        <div className='reviews-box-container'>
            <div className='reviews-box-top'>
                <div className='customer-details'>
                    <div className='profile-details'>
                        <img className='author' src={authorPic} />
                        <div className='name-star'>
                            <p>{author}</p>
                            <p className='date'>{date}</p>
                        </div>

                    </div>
                </div>
                {/* <i className='fa-regular heart fa-star'> 4 / 5 </i> */}
                <p className='heart'> 4 / 5 </p>

            </div>
            <div className='reviews-box-bottom'>
                <p>{review}... <span style={{color: 'rgb(5, 163, 121)', cursor: "pointer"}}>read more</span></p>
            </div>
        </div>
    )
}

export default ReviewsBox