import React from 'react'
import './BlogsPage.css'
import blogs_1 from '../../asserts/Fronted end/the vlogging trap `.jpg'
import blogs_2 from '../../asserts/Fronted end/haris rauf - the villain 2.jpg'
import blogs_3 from '../../asserts/Fronted end/time travel mystery.jpg'
import BlogsBox from '../../Components/Blogs-Box/BlogsBox'

const BlogsPage = () => {

    const blogsData = [
        {
            id: "1",
            title: "How These Family Vloggers are Destroying our Yuth's Minds",
            description: "How These Family Vloggers are Destroying our Yuth's Minds How These Family Vloggers are Destroying our Yuth's Minds How These Family Vloggers are Destroying our Yuth's Minds.",
            date: "December 6 2024",
            category: 'Blogs | Reality Based Videos',
            comments: '2',
            img: blogs_1
        },
        {
            id: "2",
            title: "How These Family Vloggers are Destroying our Yuth's Minds",
            description: "How These Family Vloggers are Destroying our Yuth's Minds How These Family Vloggers are Destroying our Yuth's Minds How These Family Vloggers are Destroying our Yuth's Minds.",
            date: "December 6 2024",
            category: 'Blogs | Reality Based Videos',
            comments: '2',
            img: blogs_2
        },
        {
            id: "3",
            title: "How These Family Vloggers are Destroying our Yuth's Minds",
            description: "How These Family Vloggers are Destroying our Yuth's Minds How These Family Vloggers are Destroying our Yuth's Minds How These Family Vloggers are Destroying our Yuth's Minds.",
            date: "December 6 2024",
            category: 'Blogs | Reality Based Videos',
            comments: '2',
            img: blogs_3
        },

        {
            id: "1",
            title: "How These Family Vloggers are Destroying our Yuth's Minds",
            description: "How These Family Vloggers are Destroying our Yuth's Minds How These Family Vloggers are Destroying our Yuth's Minds How These Family Vloggers are Destroying our Yuth's Minds.",
            date: "December 6 2024",
            category: 'Blogs | Reality Based Videos',
            comments: '2',
            img: blogs_1
        },
    ];

    return (
        <div className='blogs-page' id='blogs'>
            <div className='blogs-page-content'>
                <div className='blogs-heading'>
                    <h2>Our Articles</h2>
                    <hr />
                    <p>please check us our latest blogs new</p>
                </div>
                <div className='blogs-page-main'>
                    {blogsData.map((item) => (
                        <BlogsBox
                            key={item.id} title={item.title} description={item.description} date={item.date} comments={item.comments} category={item.category} img={item.img} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default BlogsPage