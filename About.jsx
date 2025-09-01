import './About.css'
import { FaLightbulb, FaBullseye, FaHeart } from 'react-icons/fa'

function About() {
    return (
        <div className="about-page">
            <div className="about-container">
                <h1 className="about-title">About Us</h1>
                <p className="about-subtitle">
                    Discover who we are, our mission, and the values that drive us forward.
                </p>

                <div className="about-cards">
                    <div className="about-card">
                        <div className="card-icon">
                            <FaLightbulb />
                        </div>
                        <h2 className="card-title">Our Story</h2>
                        <p className="card-text">
                            We are passionate about creating amazing web experiences using modern technologies.
                            Our team specializes in React development and user-friendly applications.
                        </p>
                    </div>

                    <div className="about-card">
                        <div className="card-icon">
                            <FaBullseye />
                        </div>
                        <h2 className="card-title">Our Mission</h2>
                        <p className="card-text">
                            To deliver high-quality, performant web applications that solve real-world problems
                            and provide exceptional user experiences.
                        </p>
                    </div>

                    <div className="about-card">
                        <div className="card-icon">
                            <FaHeart />
                        </div>
                        <h2 className="card-title">Our Values</h2>
                        <ul className="card-list">
                            <li>Innovation & creativity</li>
                            <li>Quality & attention to detail</li>
                            <li>User-centered design</li>
                            <li>Continuous learning</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default About
