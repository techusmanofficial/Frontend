import React, { createContext, useState, useEffect } from 'react';

// Creating Context
export const AllDataStates = createContext();

const AllDataContext = (props) => {
    // State for storing courses
    const [courses, setCourses] = useState([]);

    // Function to fetch all courses
    const getAllCourses = async () => {
        try {
            const response = await fetch("http://localhost:5000/api/course/fetch-courses");
            const data = await response.json();
            setCourses(data);
        } catch (error) {
            console.error("Error fetching courses:", error);
        }
    };
    // console.log(courses)


    return (
        <AllDataStates.Provider value={{ courses, getAllCourses }}>
            {props.children}
        </AllDataStates.Provider>
    );
};

export default AllDataContext;
