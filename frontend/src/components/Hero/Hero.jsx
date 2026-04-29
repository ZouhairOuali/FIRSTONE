import React from 'react';
import './Hero.css';

export default function Hero() {
    return (
        <section className="hero-section">
            {/* Background Overlay */}
            <div className="hero-overlay"></div>

            {/* Navbar */}
            <nav className="hero-nav">
                <div className="nav-container">
                    <div className="logo-section">
                        <img src="https://static.vecteezy.com/system/resources/thumbnails/007/559/019/small/restaurant-hand-written-lettering-logo-with-label-badge-emblem-design-free-vector.jpg" alt="Logo" className="logo-img" />
                        <h1 className="brand-name">Café Restaurant italiy</h1>
                    </div>
                    
                    <ul className="nav-menu">
                        <li><a href="#accueil">ACCUEIL</a></li>
                        <li><a href="#propos">À PROPOS</a></li>
                        <li><a href="#menu">MENU</a></li>
                        <li><a href="#galerie">GALERIE</a></li>
                        <li><a href="#testimonials">TESTIMONIALS</a></li>
                        <li><a href="#contacte">CONTACTE</a></li>
                    </ul>

                    <button className="nav-btn-reserver">RESERVER</button>
                </div>
            </nav>
           
                <div className='raya'>
                    <span className='khder'></span>
                    <span className='byed'></span>
                    <span className='hmer'></span>
                </div>

            {/* Main Content */}
            <div className="hero-main-content">
                <span className="hero-badge">BIENVENUE À FÈS</span>
                
                <h2 className="main-title">
                    Découvrez le goût <br /> authentique de Fès.
                </h2>
                
                <p className="main-description">
                    Là où l'hospitalité marocaine traditionnelle rencontre <br /> 
                    l'élégance moderne au cœur de l'ancienne médina.
                </p>

                <div className="hero-cta-group">
                    <button className="btn-gold">RÉSERVER UNE TABLE :</button>
                    <button className="btn-outline">EXPLORER LE MENU</button>
                </div>

                {/* Arrow Down */}
                <div className="arrow-down">
                    <span>↓</span>
                </div>
            </div>
        </section>
    );
}