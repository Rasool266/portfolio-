import React from 'react'
import './About.css'

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              Welcome to my portfolio! I'm a passionate developer with expertise
              in modern web technologies. I love creating beautiful, functional,
              and user-friendly applications that solve real-world problems.
            </p>
            <p>
              With a strong foundation in HTML, CSS, JavaScript, and React, I
              enjoy building responsive web applications that provide excellent
              user experiences across all devices.
            </p>
            <p>
              When I'm not coding, I enjoy learning new technologies, contributing
              to open-source projects, and staying up-to-date with the latest
              trends in web development.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

