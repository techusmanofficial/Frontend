import React from 'react'
import './ReviewsPage.css'
import author_1 from '../../asserts/Fronted end/review-author-1.jpg'
import author_2 from '../../asserts/Fronted end/review-author-2.jpg'
// import author_3 from '../../asserts/Fronted end/review-author-3.jpg'
import ReviewsBox from '../../Components/ReviewsBox/ReviewsBox'
import ReviewsForm from '../../Components/ReviewsForm/ReviewsForm';


const ReviewsPage = (onAddReview) => {

    const reviewData = [
        {
            id: '1',
            author: 'Samuel Harper',
            authorPic: author_1,
            review: 'The taste is absolutely delicious, and the service was top-notch. Highly recommend trying their signature burger combos!',
            date: '12/01/2025'

        },
        {
            id: '2',
            author: 'Samuel Harper',
            authorPic: author_2,
            review: 'The taste is absolutely delicious, and the service was top-notch. Highly recommend trying their signature burger combos!',
            date: '12/01/2025'

        },

        {
            id: '2',
            author: 'Samuel Harper',
            authorPic: author_2,
            review: 'The taste is absolutely delicious, and the service was top-notch. Highly recommend trying their signature burger combos!',
            date: '12/01/2025'

        },

        {
            id: '2',
            author: 'Samuel Harper',
            authorPic: author_2,
            review: 'The taste is absolutely delicious, and the service was top-notch. Highly recommend trying their signature burger combos!',
            date: '12/01/2025'

        },

        {
            id: '2',
            author: 'Samuel Harper',
            authorPic: author_2,
            review: 'The taste is absolutely delicious, and the service was top-notch. Highly recommend trying their signature burger combos!',
            date: '12/01/2025'

        },


    ]

    return (
        <div className='reviews-page'>

            <div className='reviews-page-content'>
                <h2>Customer Reviews</h2>
                <hr />
                <p className='review-page-text'>See what our customers are saying about their mouth-watering experiences and why they keep coming back for more!</p>

                <ReviewsForm />
                
                <hr/>

                <div className='review-page-main'>
                    {reviewData.map((item) => (
                        <ReviewsBox
                            key={item.id} author={item.author} authorPic={item.authorPic} review={item.review} date={item.date} />
                    ))}
                </div>
            </div>

        </div>
    )
}

export default ReviewsPage