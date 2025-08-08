import React, { useState } from 'react'
import './App.css';
import Navbar from '../src/Components/Navbar/Navbar'
import Home from './Pages/Home/Home';
import Footer from './Components/Footer/Footer';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Courses from './Pages/Courses/Courses';
import Blogs from './Pages/Blogs/BlogsPage';
import ReviewsPage from './Pages/Reviews/ReviewsPage';
import ContactUs from './Pages/Contact Us/ContactUs';
import LoginPopup from './Components/LoginPopup/LoginPopup'
import Disclaimer from './Pages/Disclaimer/Disclaimer';
import PrivacyPolicy from './Pages/Privacy Police/PrivacyPolicy';
import TermsAndConditions from './Pages/Terms&Condition/Terms&Condion';
import Services from './Pages/Services/Services';
import About, { AboutPage } from './Pages/About Us/AboutPage';
import AllDataContext from './Components/UseContext/AllData/AllDataContext';


function App() {

  const [showLogin, setShowLogin] = useState(false)

  return (
    <>

      <Router>
        <AllDataContext>
          {showLogin ? <LoginPopup setShowLogin={setShowLogin} /> : <></>}
          <Navbar setShowLogin={setShowLogin} />
          <div>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/blogs" element={<Blogs />} />
              <Route path="/reviews" element={<ReviewsPage />} />
              <Route path="/contact us" element={<ContactUs />} />
              <Route path="/disclaimer" element={<Disclaimer />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsAndConditions />} />
              <Route path="/services" element={<Services />} />
              <Route path="/about" element={<AboutPage />} />
            </Routes>
          </div>
          <Footer />
        </AllDataContext>
      </Router>

    </>
  );
}

export default App;
