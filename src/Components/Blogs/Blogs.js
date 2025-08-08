import React from 'react'
import './Blogs.css'
import blogs_1 from '../../asserts/Fronted end/the vlogging trap `.jpg'
import blogs_2 from '../../asserts/Fronted end/haris rauf - the villain 2.jpg'
import blogs_3 from '../../asserts/Fronted end/time travel mystery.jpg'

const Blogs = () => {
    return (
        <div className='blogs' id='blogs'>
            <div className='blogs-content'>
                <div className='blogs-heading'>
                    <h2>Latest Blogs</h2>
                    <hr />
                    <p>please check us our latest blogs new</p>
                </div>
                <div className='blogs-main'>
                    <div className='blogs-boxes'>
                        <div className='blogs-boxes-container'>
                            <div className='blog-container-image'>
                                <img src={blogs_1} alt='blog-image' />
                            </div>
                            <div className='blogs-container-content'>
                                <h2>How These Family Vloggers are Destroying our Yuth's Minds </h2>
                                <p>How These Family Vloggers are Destroying our Yuth's Minds How These Family Vloggers are Destroying our Yuth's Minds How These Family Vloggers are Destroying our Yuth's Minds</p>
                                <div className='blogs-container-dates'>
                                    <p><i class="fa-solid fa-calendar-days"></i>      December 6 2024</p>
                                    <p><i class="fa-regular fa-folder"></i> Blogs | Reality Based Videos</p>
                                    <p><i class="fa-regular fa-comment"></i> 0</p>
                                </div>
                            </div>
                        </div>
                        <div className='blogs-boxes-container'>
                            <div className='blog-container-image'>
                                <img src={blogs_2} alt='blog-image' />
                            </div>
                            <div className='blogs-container-content'>
                                <h2>Haris Rauf - The Villain? | Downfall of Haris Rauf</h2>
                                <p>How These Family Vloggers are Destroying our Yuth's Minds How These Family Vloggers are Destroying our Yuth's Minds How These Family Vloggers are Destroying our Yuth's Minds</p>
                                <div className='blogs-container-dates'>
                                    <p><i class="fa-solid fa-calendar-days"></i>      December 8 2024</p>
                                    <p><i class="fa-regular fa-folder"></i> Blogs | Reality Based Videos</p>
                                    <p><i class="fa-regular fa-comment"></i> 0</p>
                                </div>
                            </div>
                        </div>
                        <div className='blogs-boxes-container'>
                            <div className='blog-container-image'>
                                <img src={blogs_3} alt='blog-image' />
                            </div>
                            <div className='blogs-container-content'>
                                <h2>Unsolved Mysteries of Time Travler | Time Travel from 2240 </h2>
                                <p>How These Family Vloggers are Destroying our Yuth's Minds How These Family Vloggers are Destroying our Yuth's Minds How These Family Vloggers are Destroying our Yuth's Minds</p>
                                <div className='blogs-container-dates'>
                                    <p><i class="fa-solid fa-calendar-days"></i> June 16 2024</p>
                                    <p><i class="fa-regular fa-folder"></i> Blogs | Reality Based Videos</p>
                                    <p><i class="fa-regular fa-comment"></i> 0</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <button className='blogs-see-more'>See More</button>
                </div>
            </div>
        </div>
    )
}

export default Blogs