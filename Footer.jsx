import './Footer.css';

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-section">
                    <h3>About Us</h3>
                    <p>We provide high-quality services for our clients worldwide.</p>
                </div>
                <div className="footer-section">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/about">About</a></li>
                        <li><a href="/services">Services</a></li>
                        <li><a href="/contact">Contact</a></li>
                    </ul>
                </div>
                <div className="footer-section">
                    <h3>Contact</h3>
                    <p>Email: info@example.com</p>
                    <p>Phone: +91 1234567890</p>
                </div>
            </div>
            <div className="footer-bottom">
                &copy; 2025 YourCompany. All Rights Reserved.
            </div>
        </footer>
    );
}

export default Footer;
