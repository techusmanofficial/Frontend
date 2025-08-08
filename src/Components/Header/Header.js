import React from 'react'
import './Header.css'
import mainCover from '../../asserts/Fronted end/main cover.png'
import motionBG from '../../asserts/Fronted end/motion bg.mp4'

const Header = () => {
    return (
        <div className='header'>
            <video className='video' src={motionBG} autoPlay muted loop></video>
            <div className='header-content'>
                <div className='header-left'>
                    <p className='subheading'> - WELCOME TO DevWorld's Tv</p>
                    <h2>Exploring Real Stories, One Documentary at a Time</h2>
                    <p className='text'>DevWorlds uncovers the untold stories that shape our world, bringing powerful documentaries</p>
                    <button>GO TO CHANNEL <i class="fa-solid fa-arrow-right"></i></button>
                </div>

                <img className='main-cover' src={mainCover} alt='' />
            </div>
        </div>
    )
}

export default Header