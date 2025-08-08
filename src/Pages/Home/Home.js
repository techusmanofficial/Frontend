import React from 'react'
import Header from '../../Components/Header/Header'
import Courses from '../../Components/Courses/Courses'
import Services from '../../Components/Services/Services'
import AboutUs from '../../Components/About Us/About'
import Blogs from '../../Components/Blogs/Blogs'
import Reviews from '../../Components/Reviews/Reviews'

const Home = () => {
  return (
    <div>
        <Header/>
        <Courses/>
        {/* <Services/> */}
        {/* <AboutUs/> */}
        <Blogs/>
        <Reviews/>
    </div>
  )
}

export default Home