import React from 'react';
import './AnimatedLogo.css';
import ColoratoHeroLogo from '../../images/hero/hero_main_logo_real.png';

const AnimatedLogo = ({ className = '', style = {} }) => {
    return (
        <div className={`animated-logo-card ${className}`} style={style}>
            {/* Outer rotating ring */}
            <div className="logo-ring logo-ring-outer">
                <span className="ring-dot"></span>
                <span className="ring-dot ring-dot-2"></span>
                <span className="ring-dot ring-dot-3"></span>
            </div>
            {/* Middle ring */}
            <div className="logo-ring logo-ring-mid">
                <span className="ring-dot ring-dot-secondary"></span>
                <span className="ring-dot ring-dot-secondary ring-dot-s2"></span>
            </div>

            {/* Glow pulse orb */}
            <div className="logo-glow-orb"></div>

            {/* Main logo content */}
            <div className="logo-inner-card">
                {/* Hexagonal shape */}
                <div className="logo-hex-bg"></div>

                {/* Colorato Image logo */}
                <img
                    src={ColoratoHeroLogo}
                    alt="Colorato Global Innovations"
                    className="logo-image-main"
                />

                {/* Tech badges */}
                <div className="logo-tech-badges">
                    <span className="tech-badge">AI</span>
                    <span className="tech-badge">Web</span>
                    <span className="tech-badge">Mobile</span>
                    <span className="tech-badge">SEO</span>
                </div>
            </div>

            {/* Floating particles */}
            <span className="logo-particle p1"></span>
            <span className="logo-particle p2"></span>
            <span className="logo-particle p3"></span>
            <span className="logo-particle p4"></span>
            <span className="logo-particle p5"></span>
            <span className="logo-particle p6"></span>
        </div>
    );
};

export default AnimatedLogo;
