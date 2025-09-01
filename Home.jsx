import './Home.css'

function Home() {
    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-background">
                    <div className="hero-shapes">
                        <div className="shape shape-1"></div>
                        <div className="shape shape-2"></div>
                        <div className="shape shape-3"></div>
                    </div>
                </div>
                <div className="container">
                    <div className="hero-content">
                        <div className="hero-text">
                            <h1 className="hero-title">
                                Welcome to the
                                <span className="gradient-text"> Future</span>
                            </h1>
                            <p className="hero-subtitle">
                                Experience the power of modern web development with our cutting-edge
                                React application built on Vite's lightning-fast architecture.
                            </p>
                            <div className="hero-buttons">
                                <button className="btn-primary">Get Started</button>
                                <button className="btn-secondary">Learn More</button>
                            </div>
                        </div>
                        <div className="hero-visual">
                            <div className="floating-card card-1">
                                <div className="card-icon">⚡</div>
                                <h3>Fast</h3>
                            </div>
                            <div className="floating-card card-2">
                                <div className="card-icon">🚀</div>
                                <h3>Modern</h3>
                            </div>
                            <div className="floating-card card-3">
                                <div className="card-icon">✨</div>
                                <h3>Beautiful</h3>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <div className="section-header">
                        <h2>Powered by Modern Technology</h2>
                        <p>Built with the latest and greatest tools in web development</p>
                    </div>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon vite-icon">
                                <span>⚡</span>
                            </div>
                            <h3>Vite</h3>
                            <p>Lightning fast build tool with instant hot module replacement and optimized bundling</p>
                            <div className="feature-stats">
                                <span className="stat">10x Faster</span>
                            </div>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon react-icon">
                                <span>🚀</span>
                            </div>
                            <h3>React</h3>
                            <p>Modern UI library with component-based architecture and powerful state management</p>
                            <div className="feature-stats">
                                <span className="stat">Component Based</span>
                            </div>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon router-icon">
                                <span>🛣️</span>
                            </div>
                            <h3>React Router</h3>
                            <p>Seamless client-side routing for single-page applications with dynamic navigation</p>
                            <div className="feature-stats">
                                <span className="stat">SPA Ready</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section">
                <div className="container">
                    <div className="stats-grid">
                        <div className="stat-item">
                            <div className="stat-number">100+</div>
                            <div className="stat-label">Components</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">50ms</div>
                            <div className="stat-label">Load Time</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">99%</div>
                            <div className="stat-label">Performance</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">24/7</div>
                            <div className="stat-label">Support</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Build Something Amazing?</h2>
                        <p>Join thousands of developers who are already using our platform to create incredible web experiences.</p>
                        <button className="cta-button">Start Your Journey</button>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home