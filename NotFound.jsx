import { Link } from 'react-router-dom'

function NotFound() {
    return (
        <div className="page">
            <div className="container">
                <div className="not-found">
                    <h1>404</h1>
                    <h2>Page Not Found</h2>
                    <p>The page you're looking for doesn't exist.</p>
                    <Link to="/" className="home-link">
                        Go back to Home
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default NotFound