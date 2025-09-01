import './Services.css'
import { FaLaptopCode, FaPalette, FaMobileAlt, FaLightbulb, FaTools, FaChalkboardTeacher } from 'react-icons/fa'

function Services() {
    return (
        <div className="services-page">
            <div className="services-container">
                <h1 className="services-title">Our Services</h1>
                <p className="services-subtitle">Discover what we can do for you.</p>

                <div className="services-grid">
                    <div className="service-card">
                        <div className="service-icon"><FaLaptopCode /></div>
                        <h3>Web Development</h3>
                        <p>Custom web applications built with React, Vue, and other modern frameworks.</p>
                    </div>

                    <div className="service-card">
                        <div className="service-icon"><FaPalette /></div>
                        <h3>UI/UX Design</h3>
                        <p>Beautiful, intuitive user interfaces designed with your users in mind.</p>
                    </div>

                    <div className="service-card">
                        <div className="service-icon"><FaMobileAlt /></div>
                        <h3>Mobile Development</h3>
                        <p>Cross-platform mobile applications using React Native and Flutter.</p>
                    </div>

                    <div className="service-card">
                        <div className="service-icon"><FaLightbulb /></div>
                        <h3>Consulting</h3>
                        <p>Technical consulting and architecture planning for your next project.</p>
                    </div>

                    <div className="service-card">
                        <div className="service-icon"><FaTools /></div>
                        <h3>Maintenance</h3>
                        <p>Ongoing support and maintenance for your existing applications.</p>
                    </div>

                    <div className="service-card">
                        <div className="service-icon"><FaChalkboardTeacher /></div>
                        <h3>Training</h3>
                        <p>Team training and workshops on modern web development technologies.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Services
