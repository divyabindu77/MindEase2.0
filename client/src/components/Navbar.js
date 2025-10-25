// In /src/components/Navbar.js
import React from 'react';
import { NavLink } from 'react-router-dom'; // Use NavLink for active styles
import './Navbar.css';
import { FiHome, FiHeart, FiBookOpen, FiSmile, FiSun } from 'react-icons/fi'; // Import icons

const Navbar = () => {
    return (
        <header className="app-header">
            <nav className="navbar">
                <NavLink to="/" className="navbar-logo">MindEase 🌿</NavLink>
                <ul className="navbar-links">
                    <li><NavLink to="/home"><FiHome /> Home</NavLink></li>
                    <li><NavLink to="/relief"><FiSun /> Relief</NavLink></li>
                    <li><NavLink to="/journaling"><FiBookOpen /> Journaling</NavLink></li>
                    <li><NavLink to="/mood"><FiSmile /> Mood</NavLink></li>
                    <li><NavLink to="/comfort"><FiHeart /> Comfort</NavLink></li>
                </ul>
                <button className="sos-button-nav">SOS</button>
            </nav>
        </header>
    );
};

export default Navbar;