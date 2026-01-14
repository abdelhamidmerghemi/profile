import { Link, useLocation } from 'react-router-dom';
import { Home, User, Briefcase, Mail } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const location = useLocation();
    const path = location.pathname;

    return (
        <div className="navbar-container">
            <nav className="navbar-pill">
                <Link to="/" className={`nav-item ${path === '/' && window.location.hash === '' ? 'active' : ''}`}>
                    <Home size={20} />
                </Link>
                <a href="/#about" className="nav-item">
                    <User size={20} />
                </a>
                <a href="/#projects" className="nav-item">
                    <Briefcase size={20} />
                </a>
                <a href="/#contact" className="nav-item">
                    <Mail size={20} />
                </a>
            </nav>
        </div>
    );
};

export default Navbar;
