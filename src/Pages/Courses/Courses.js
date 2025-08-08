import React, { useEffect, useState } from 'react';
import './Courses.css';
import CoursesBox from '../../Components/Courses-Box/CoursesBox';

const Courses = () => {
  const [courses, setCourses] = useState([]);

  // Fetch courses from backend
  const getAllCourses = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/course/fetch-courses");
      const data = await response.json();
      setCourses(data);
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
  };

  useEffect(() => {
    getAllCourses();
  }, []);

  // console.log('Fetched Courses:', courses);

  return (
    <div className="courses-pages">
      <div className="courses-pages-content">
        <div className='popular-courses'>
          <div className="popular-course-heading">
            <h2>Popular Courses</h2>
            <hr />
            <p>Discover the best courses to boost your skills and achieve your goals. Enroll today!</p>
          </div>
          <div className="popular-course-main">
            {courses.map((courses1) => (
              <CoursesBox courses1={courses1} key={courses1._id} />
            ))}
          </div>
        </div>

        <div className='Recomended-courses'>
          <div className="recomended-course-heading">
            <h2>Recommended Courses</h2>
            <hr />
            <p>Discover the best courses to boost your skills and achieve your goals. Enroll today!</p>
          </div>
          <div className="recomended-course-main">
            {courses.map((courses1) => (
              <CoursesBox courses1={courses1} key={courses1._id} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Courses;
