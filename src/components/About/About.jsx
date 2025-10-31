import React from 'react'
import './About.css'
const About = () => {
  return (
    <div className='about'>
        <div className="head">
            <h1>Hey world, I`m Ishwarya</h1>
            <div className="underline"></div>
        </div>
        <div className="content">
            <p>Hi! I'm Ishwarya, a passionate developer skilled in building modern, responsive web applications using MongoDB, Express, React, Node.js, and Tailwind CSS.</p>
        </div>
        <div className="content">
            <p>I enjoy creating clean and user-friendly interfaces while also understanding how the backend works to make everything function smoothly. I love turning ideas into real-world projects that are both functional and visually appealing.</p>
        </div>
        <div className="social-links">
          <a href="https://www.linkedin.com/in/n-ishwarya-b02602359/" target="_blank" rel="noreferrer">
            <i className="fa-brands fa-linkedin"></i>
          </a>
          <a href="https://github.com/Ishwarya2006-N" target="_blank">
                <i class="fa-brands fa-github"></i>
            </a>
        </div>
    </div>
  )
}

export default About