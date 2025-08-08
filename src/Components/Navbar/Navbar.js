import React, { useState, useNavigate } from 'react'
import './Navbar.css'
import logo from '../../asserts/Fronted end/logo.png'
import hamburger from '../../asserts/Fronted end/hamburger.png'
import { Link } from 'react-router-dom'

const Navbar = (props) => {

  const [active, setActive] = useState('home')
  // const history = useNavigate()

  const { setShowLogin } = props

  const email = localStorage.getItem('email')
  const token = localStorage.getItem(`token_${email}`)

  const handlelogout = () => {
    if( window.confirm('Are you sure')){
    localStorage.removeItem(`token_${email}`);
    localStorage.removeItem('email');
    // history('/')
    }
    // window.location.reload(); // Reload to apply changes
  }

  return (
    <div className='navbar'>
      <Link to='/'><img className='logo' src={logo} alt='logo' /></Link>
      <div className='navbar-mid'>
        <ul>
          <Link to='/' style={{ color: 'white', textDecoration: 'none' }} className={active === 'home' ? 'active' : ''} onClick={() => setActive('home')}>Home</Link>
          <Link to='/courses' style={{ color: 'white', textDecoration: 'none' }} className={active === 'courses' ? 'active' : ''} onClick={() => setActive('courses')}>Courses</Link>
          <Link to="/blogs" style={{ color: 'white', textDecoration: 'none' }} className={active === 'blogs' ? 'active' : ''} onClick={() => setActive('blogs')}>Blogs</Link>
          <Link to='/reviews' style={{ color: 'white', textDecoration: 'none' }} className={active === 'reviews' ? 'active' : ''} onClick={() => setActive('reviews')}>Reviews</Link>
          <Link to='/contact us' style={{ color: 'white', textDecoration: 'none' }} className={active === 'contact us' ? 'active' : ''} onClick={() => setActive('contact us')}>Contact us</Link>
        </ul>
      </div>

      <div className='navbar-right'>
        {token ? (
          <>
            <li>
              <Link to="/profile">
              <i style={{color: 'rgb(4, 216, 161)', fontSize: '23px'}} class="fa-solid fa-user"></i>
              </Link>
            </li>
            {/* <li>
              <button onClick={handlelogout} >Logout</button>
            </li> */}
          </>
        ) : (
          <>
            <li>
              <button onClick={() => setShowLogin(true)}>sign in</button>

            </li>
          </>
        )}

        <img className='hamburger' src={hamburger} alt='logo' />
      </div>
    </div>
  )
}

export default Navbar