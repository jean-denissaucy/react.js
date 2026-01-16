import React from 'react';
import './Navbar.css';

const Navbar = ({ bestScore }) => {
    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className="navbar-logo">
                    <span className="logo-icon"></span>
                    <span className="logo-text">Memory</span>
                </div>

                {bestScore !== null && (
                    <div className="best-score">
                        <span className="best-score-label">Meilleur score:</span>
                        <span className="best-score-value">{bestScore}</span>
                    </div>
                )}

                <ul className="navbar-menu">
                    <li className="navbar-item">
                        <a href="#home" className="navbar-link">Accueil</a>
                    </li>
                    <li className="navbar-item">
                        <a href="#play" className="navbar-link">Jouer</a>
                    </li>
                    <li className="navbar-item">
                        <a href="#scores" className="navbar-link">Scores</a>
                    </li>
                    <li className="navbar-item">
                        <a href="#about" className="navbar-link">À propos</a>
                    </li>
                </ul>

                <div className="navbar-actions">
                    <button className="navbar-button">Se connecter</button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
