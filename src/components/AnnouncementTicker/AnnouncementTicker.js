import React from 'react';
import { Link } from 'react-router-dom';
import './AnnouncementTicker.css';

const items = [
    { icon: '🚀', label: 'NEW', text: 'Launching AI-Powered Website Solutions — Book a Free Demo Today!' },
    { icon: '🎯', label: 'OFFER', text: '30% OFF on Digital Marketing Packages — Limited Time Only!' },
    { icon: '💼', label: 'HIRING', text: 'We Are Hiring — UI/UX Designers, React Developers & SEO Experts!' },
    { icon: '⭐', label: 'RATED', text: '500+ Happy Clients | 4.9★ Average Rating on Google & Clutch' },
    { icon: '📱', label: 'NEW', text: 'Android & iOS App Development Starting at Just ₹9,999!' },
    { icon: '🔥', label: 'HOT', text: 'Social Media Growth Packages — Grow Your Brand with Hatbaliya!' },
    { icon: '📊', label: 'SEO', text: 'Rank #1 on Google — Proven SEO Strategies for Every Business!' },
    { icon: '🎨', label: 'DESIGN', text: 'Premium Logo & Brand Identity Design — Starting ₹1,999 Only!' },
];

const AnnouncementTicker = () => {
    return (
        <div className="announcement_ticker_bar">
            {/* Clean status pill */}
            <div className="ticker_label_minimal">
                <span className="ticker_live_pulse"></span>
                LIVE NOW
            </div>

            {/* Minimalist central text */}
            <div className="ticker_center_minimal">
                <p className="ticker_premium_text">
                    Transforming Businesses with <span className="blue_bold">AI & IT Solutions</span>
                </p>
            </div>

            {/* Simple arrow CTA */}
            <Link to="/contact" className="ticker_link_minimal">
                Book a Free Consultation <i className="fa-solid fa-chevron-right ms-2"></i>
            </Link>
        </div>
    );
};

export default AnnouncementTicker;
