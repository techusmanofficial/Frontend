import React, { useState } from 'react'
import './Reviews.css'
import author_1 from '../../asserts/Fronted end/review-author-1.jpg'
import author_2 from '../../asserts/Fronted end/review-author-2.jpg'
import author_3 from '../../asserts/Fronted end/review-author-3.jpg'
import rating_star from '../../asserts/Fronted end/rating_starts.png'

const Reviews = () => {

    const [heartCheck, setHeartCheck] = useState('unActive')

    return (
        <div className='reviews' id='reviews'>
            <h2>Customer Reviews</h2>
            <hr/>
            <p className='review-text'>See what our customers are saying about their mouth-watering experiences and why they keep coming back for more!</p>
            <div className='review-container'>
                <div className='reviews-boxs'>
                    <div className='boxs'>
                        <div className='customer-details'>
                            <div className='profile-details'>
                                <img className='author' src={author_1} />
                                <div className='name-star'>
                                    <p>Samuel Harper</p>
                                    <img src={rating_star} />
                                </div>

                            </div>
                        </div>
                        <i
                            onClick={() => setHeartCheck(heartCheck === 'unActive' ? 'Active' : 'unActive')}
                            className={heartCheck === 'unActive' ? 'fa-regular heart fa-heart' : 'fa-solid heart fa-heart'}>
                        </i>
                    </div>
                    <div className='review'>
                        <p>The taste is absolutely delicious, and the service was top-notch. Highly recommend trying their signature burger combos!</p>
                    </div>
                </div>
                <div className='reviews-boxs'>
                    <div className='boxs'>
                        <div className='customer-details'>
                            <div className='profile-details'>
                                <img className='author' src={author_2} />
                                <div className='name-star'>
                                    <p>Jessica Warren</p>
                                    <img src={rating_star} />
                                </div>

                            </div>
                        </div>
                        <i
                            onClick={() => setHeartCheck(heartCheck === 'unActive' ? 'Active' : 'unActive')}
                            className={heartCheck === 'unActive' ? 'fa-regular heart fa-heart' : 'fa-solid heart fa-heart'}>
                        </i>
                    </div>
                    <div className='review'>
                        <p>I love the variety of dishes offered here. Each bite is packed with flavor and freshness—definitely my new favorite spot!</p>
                    </div>
                </div>
                <div className='reviews-boxs'>
                    <div className='boxs'>
                        <div className='customer-details'>
                            <div className='profile-details'>
                                <img className='author' src={author_3} />
                                <div className='name-star'>
                                    <p>Thomas Blake</p>
                                    <img src={rating_star} />
                                </div>

                            </div>
                        </div>
                        <i
                            onClick={() => setHeartCheck(heartCheck === 'unActive' ? 'Active' : 'unActive')}
                            className={heartCheck === 'unActive' ? 'fa-regular heart fa-heart' : 'fa-solid heart fa-heart'}>
                        </i>
                    </div>
                    <div className='review'>
                        <p>incredible experience! From the crispy fries to the juicy burgers, everything was perfect. Can’t wait to visit again!</p>
                    </div>
                </div>
            </div>
            <button className='review-button'>See More</button>
        </div>
    )
}

export default Reviews