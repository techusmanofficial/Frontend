import React from 'react'
import './Courses.css'
import course_1 from '../../asserts/Fronted end/courses_1.jpg'
import course_2 from '../../asserts/Fronted end/courses_2.jpg'
import course_3 from '../../asserts/Fronted end/courses_3.jpg'
import rating_star from '../../asserts/Fronted end/rating_starts.png'

const Courses = () => {
    return (
        <div className='courses' id='courses'>
            <div className='courses-content'>
                <div className='courses-heading'>
                    <h2>Our Courses</h2>
                    <hr />
                    <p>Unlock knowledge through expert-led courses designed to inspire and empower</p>
                </div>
                <div className='courses-bottom'>
                    <div className='courses-boxes'>
                        <div className='course-boxes-container'>
                            <div className='course-con-body-top'>
                                <img src={course_1} alt='course image' />
                                <div className='course-container-ribon'></div>
                            </div>
                            <div className='course-con-body-bottom'>
                                <div className='free-course-heading'>
                                    <p>Free Course</p>
                                    <h2>Complete Web Development Course</h2>
                                </div>
                                <p>Master the art of web development with our Complete Web Development Course! Learn HTML, CSS, JavaScript, and backend technologies to create stunning, responsive websites.</p>
                                <div className='course-con-last'>
                                    <button>Start Watching</button>
                                </div>
                            </div>
                        </div>
                        <div className='course-boxes-container'>
                            <div className='course-con-body-top'>
                                <img src={course_2} alt='course image' />
                                <div className='course-container-ribon'></div>
                            </div>
                            <div className='course-con-body-bottom'>
                            <div className='free-course-heading'>
                                    <p>Free Course</p>
                                    <h2>Complete Web Development Course</h2>
                                </div>
                                <p>Master the art of YouTube thumbnail design with our comprehensive course! Learn color theory, typography, and advanced design techniques to create eye-catching thumbnails that boost clicks and views.</p>
                                <div className='course-con-last'>
                                    <button>Start Watching</button>
                                </div>
                            </div>
                        </div>
                        <div className='course-boxes-container'>
                            <div className='course-con-body-top'>
                                <img src={course_3} alt='course image' />
                                <div className='course-container-ribon'></div>
                            </div>
                            <div className='course-con-body-bottom'>
                            <div className='free-course-heading'>
                                    <p>Free Course</p>
                                    <h2>Complete Web Development Course</h2>
                                </div>
                                <p>Master the art of YouTube SEO with our comprehensive course! Learn keyword research, audience targeting, and optimization techniques to rank your videos higher and grow your channel. Whether you're starting or scaling, this course is your key to success.</p>
                                <div className='course-con-last'>                                    <button>Start Watching</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <button className='course-see-more'>See More</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Courses
