import React from 'react'
import './AboutPage.css'
import aboutIMG from '../../asserts/Fronted end/about us.png'

export const AboutPage = () => {
    return (
        <div className='about-page'>
            <div className='about-page-content'>

                <div className='about-page-top'>
                    <div className='about-page-content-right'>
                        <img className='about-page-img' src={aboutIMG} alt='about img' />
                    </div>
                    <div className='about-page-content-left'>
                        <p className='about-page-heading'>- About me</p>
                        <h2>I'm Usman Ali</h2>
                        <p>Welcome to my world of web development, where creativity meets functionality! With expertise in crafting responsive and visually stunning websites, I specialize in turning ideas into interactive digital experiences. From sleek front-end designs using modern tools like HTML, CSS, and JavaScript to robust back-end solutions, I ensure every project is user-focused and performance-driven.My passion lies in creating websites that not only look great but also
                            I specialize in turning ideas into interactive digital experiences. From sleek front-end designs using modern tools like HTML, CSS, and JavaScript to robust back-end solutions, I ensure every project is user-focused and performance-driven.My passion lies in creating websites that not only look great but also deliver seamless functionality, tailored to meet individual needs. Whether it's a business site, personal portfolio, or e-commerce platform, I am committed to providing innovative and efficient solutions that help my clients succeed in the digital space.
                        </p>
                    </div>
                </div>
                <hr />
                <div className='about-page-bottom'>
                    <div className='youtube'>
                        <p>Youtube Subscriber</p>
                        <h2>197</h2>
                    </div>
                    <div className='facebook'>
                        <p>Facebook Followers</p>
                        <h2>07</h2>
                    </div>
                    <div className='instagram'>
                        <p>Instagram Followers</p>
                        <h2>16</h2>
                    </div>
                </div>

            </div>
        </div>
    )
}
