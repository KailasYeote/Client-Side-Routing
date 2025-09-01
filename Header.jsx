import { NavLink } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './Header.css'

function Header() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.scrollY
            setIsScrolled(scrollTop > 50)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen)
    }

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false)
    }

    return (
        <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
            <div className="header-background">
                <div className="header-blur"></div>
                <div className="header-glow"></div>
            </div>

            <div className="container">
                <div className="logo">
                    <div className="logo-icon">
                        <div className="logo-shape"></div>
                    </div>
                    <h2 className="logo-text">
                        <span className="logo-gradient">My</span>App
                    </h2>
                </div>

                {/* Desktop Navigation */}
                <nav className="nav desktop-nav">
                    <ul className="nav-list">
                        <li className="nav-item">
                            <NavLink
                                to="/"
                                className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
                            >
                                <span className="nav-text">Home</span>
                                <div className="nav-indicator"></div>
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink
                                to="/about"
                                className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
                            >
                                <span className="nav-text">About</span>
                                <div className="nav-indicator"></div>
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink
                                to="/services"
                                className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
                            >
                                <span className="nav-text">Services</span>
                                <div className="nav-indicator"></div>
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink
                                to="/contact"
                                className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
                            >
                                <span className="nav-text">Contact</span>
                                <div className="nav-indicator"></div>
                            </NavLink>
                        </li>
                    </ul>
                </nav>

                {/* CTA Button */}
                <div className="header-cta">
                    <button className="cta-btn">
                        <span>Get Started</span>
                        <div className="btn-glow"></div>
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className={`mobile-menu-btn ${isMobileMenuOpen ? 'active' : ''}`}
                    onClick={toggleMobileMenu}
                    aria-label="Toggle mobile menu"
                >
                    <span className="hamburger-line"></span>
                    <span className="hamburger-line"></span>
                    <span className="hamburger-line"></span>
                </button>

                {/* Mobile Navigation */}
                <nav className={`mobile-nav ${isMobileMenuOpen ? 'active' : ''}`}>
                    <div className="mobile-nav-overlay" onClick={closeMobileMenu}></div>
                    <div className="mobile-nav-content">
                        <ul className="mobile-nav-list">
                            <li className="mobile-nav-item">
                                <NavLink
                                    to="/"
                                    className={({ isActive }) => isActive ? 'mobile-nav-link active' : 'mobile-nav-link'}
                                    onClick={closeMobileMenu}
                                >
                                    <span className="mobile-nav-icon">🏠</span>
                                    <span className="mobile-nav-text">Home</span>
                                </NavLink>
                            </li>
                            <li className="mobile-nav-item">
                                <NavLink
                                    to="/about"
                                    className={({ isActive }) => isActive ? 'mobile-nav-link active' : 'mobile-nav-link'}
                                    onClick={closeMobileMenu}
                                >
                                    <span className="mobile-nav-icon">ℹ️</span>
                                    <span className="mobile-nav-text">About</span>
                                </NavLink>
                            </li>
                            <li className="mobile-nav-item">
                                <NavLink
                                    to="/services"
                                    className={({ isActive }) => isActive ? 'mobile-nav-link active' : 'mobile-nav-link'}
                                    onClick={closeMobileMenu}
                                >
                                    <span className="mobile-nav-icon">⚙️</span>
                                    <span className="mobile-nav-text">Services</span>
                                </NavLink>
                            </li>
                            <li className="mobile-nav-item">
                                <NavLink
                                    to="/contact"
                                    className={({ isActive }) => isActive ? 'mobile-nav-link active' : 'mobile-nav-link'}
                                    onClick={closeMobileMenu}
                                >
                                    <span className="mobile-nav-icon">📧</span>
                                    <span className="mobile-nav-text">Contact</span>
                                </NavLink>
                            </li>
                        </ul>
                        <div className="mobile-nav-footer">
                            <button className="mobile-cta-btn" onClick={closeMobileMenu}>
                                Get Started
                            </button>
                        </div>
                    </div>
                </nav>
            </div>
        </header>
    )
}

export default Header