import React, { useState } from 'react';
import './ReviewsForm.css'; // Add your CSS file here for styling

const ReviewsForm = ({ onAddReview }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [review, setReview] = useState('');
  const [rating, setRating] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate the input
    if (!name || !email || !review || !rating) {
      alert('Please fill out all fields');
      return;
    }

    // Pass the new review data to the parent
    const newReview = {
      name,
      email,
      review,
      rating,
    };

    onAddReview(newReview);

    // Clear the form
    setName('');
    setEmail('');
    setReview('');
    setRating('');
  };

  return (
    <div className='review-form-container'>
      <h2>Submit Your Review</h2>
      <form onSubmit={handleSubmit} className='review-form'>
        <div className='form-group'>
          <label htmlFor='name'>Name:</label>
          <input
            type='text'
            id='name'
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder='Enter your name'
            required
          />
        </div>

        <div className='form-group'>
          <label htmlFor='email'>Email:</label>
          <input
            type='email'
            id='email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder='Enter your email'
            required
          />
        </div>

        <div className='form-group'>
          <label htmlFor='review'>Review:</label>
          <textarea
            id='review'
            value={review}
            onChange={(e) => setReview(e.target.value)}
            placeholder='Write your review here'
            rows='4'
            required
          ></textarea>
        </div>

        <div className='form-group'>
          <label htmlFor='rating'>Rating (1-5):</label>
          <input
            type='number'
            id='rating'
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            placeholder='Rate from 1 to 5'
            min='1'
            max='5'
            required
          />
        </div>

        <button type='submit'>Submit Review</button>
      </form>
    </div>
  );
};

export default ReviewsForm;
