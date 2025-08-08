import React from 'react';
import './CoursesBox.css';

const CoursesBox = ({ courses1 }) => {
  if (!courses1) {
    return <div>Loading...</div>;
  }

  return (
    <div className='courses-box-container'>
      <div className='course-box-body-top'>
        <img src={courses1.image || courses1.img || 'fallback-image.jpg'} alt='course image' />
        <div className='course-box-ribon'></div>
      </div>
      <div className='course-box-body-bottom'>
        <div className='course-box-body-heading'>
          <p>{courses1.type}</p>
          <h2>{courses1.title}</h2>
        </div>
        <p>{courses1.description}</p>
        <div className='course-box-last'>
          <button>Start Watching</button>
        </div>
      </div>
    </div>
  );
};

export default CoursesBox;
