import './Contact.css'

function Contact() {
    return (
        <div className="contact-page">
            <div className="contact-container">
                <h1 className="contact-title">Get in Touch</h1>
                <p className="contact-subtitle">
                    We'd love to hear from you! Fill out the form below and we'll get back to you as soon as possible.
                </p>

                <form className="contact-form">
                    <div className="form-group">
                        <label htmlFor="name">Name</label>
                        <input type="text" id="name" name="name" placeholder="Your Name" />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" name="email" placeholder="Your Email" />
                    </div>

                    <div className="form-group">
                        <label htmlFor="message">Message</label>
                        <textarea id="message" name="message" rows="5" placeholder="Your Message"></textarea>
                    </div>

                    <button type="submit" className="submit-btn">
                        Send Message
                        <div className="btn-glow"></div>
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Contact
