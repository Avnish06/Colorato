import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import MobileMenu from '../MobileMenu/MobileMenu';
import ColoratoLogo from '../../images/hero/colorato_logo_new.png';
import './MegaMenuModern.css';

const Header = () => {
    const [mobailActive, setMobailState] = useState(false);
    const [isSticky, setSticky] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setSticky(window.scrollY > 80);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const ClickHandler = () => {
        window.scrollTo(10, 0);
    };

    return (
        <header className={`site_header master_mind_header ${isSticky ? 'header_sticky' : ''}`}>

            <div className="header_bottom">
                <div className="header_main_wrapper d-flex align-items-stretch">

                    {/* LOGO SECTION (WHITE) */}
                    <div className="logo_section px-4 d-flex align-items-center">
                        <div className="site_logo">
                            <Link onClick={ClickHandler} className="site_link d-flex align-items-center gap-2" to="/">
                                <div className="logo_container_hero">
                                    <img src={ColoratoLogo} alt="Colorato Logo" />
                                </div>
                                <div className="brand_text_hero ms-2 text-start">
                                    <h4 className="mb-0 fw-bold">COLORATO</h4>
                                    <span className="small">TECHNOLOGIES</span>
                                </div>
                            </Link>
                        </div>
                    </div>

                    {/* NAV SECTION (DARKER SIDE) */}
                    <div className="nav_section flex-grow-1">
                        <div className="nav_content_inner d-flex align-items-center justify-content-between px-5 h-100">

                            <nav className="main_menu navbar navbar-expand-lg">
                                <div className="main_menu_inner collapse navbar-collapse">
                                    <ul className="main_menu_list unordered_list">
                                        <li><Link onClick={ClickHandler} to="/">HOME</Link></li>
                                        <li className="dropdown">
                                            <Link onClick={ClickHandler} to="/about">ABOUT US</Link>
                                            <ul className="dropdown-menu">
                                                <li><Link onClick={ClickHandler} to="/about">Our Company</Link></li>
                                                <li><Link onClick={ClickHandler} to="/about#founder">Founder Message</Link></li>
                                                <li><Link onClick={ClickHandler} to="/about#vision">Vision & Mission</Link></li>
                                                <li><Link onClick={ClickHandler} to="/about#values">Core Values</Link></li>
                                                <li><Link onClick={ClickHandler} to="/team">Our Team</Link></li>
                                            </ul>
                                        </li>
                                        <li><Link onClick={ClickHandler} to="/about#founder">FOUNDER MESSAGE</Link></li>
                                        <li className="dropdown">
                                            <Link onClick={ClickHandler} to="/service">SERVICE</Link>
                                            <ul className="dropdown-menu">
                                                <li><Link onClick={ClickHandler} to="/service">UI/UX Designing</Link></li>
                                                <li><Link onClick={ClickHandler} to="/service">Website Development</Link></li>
                                                <li><Link onClick={ClickHandler} to="/service">Digital Marketing</Link></li>
                                                <li><Link onClick={ClickHandler} to="/service">SEO & Content Marketing</Link></li>
                                                <li><Link onClick={ClickHandler} to="/service">Graphics Designing</Link></li>
                                                <li><Link onClick={ClickHandler} to="/service-s1">Software Development</Link></li>
                                            </ul>
                                        </li>
                                        <li><Link onClick={ClickHandler} to="/blog">BLOG</Link></li>

                                    </ul>
                                </div>
                            </nav>

                            <div className="header_actions_group d-flex align-items-center gap-3">
                                <Link onClick={ClickHandler} className="btn_register_hero" to="/contact">
                                    REGISTER NOW
                                </Link>

                                <button className="mobile_menu_btn d-lg-none text-white ms-2 border-0 bg-transparent" onClick={() => setMobailState(!mobailActive)}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                                </button>
                            </div>

                        </div>
                    </div>

                </div>
            </div>

            {/* Mobile Menu Wrap */}
            <div className="mobail-wrap d-lg-none">
                <div className={`mobail-menu ${mobailActive ? "active" : ""}`}>
                    <div className="xb-header-menu-scroll">
                        <div className="xb-menu-close" onClick={() => setMobailState(false)}>✕</div>
                        <nav className="xb-header-nav">
                            <MobileMenu />
                        </nav>
                    </div>
                </div>
                <div className="xb-header-menu-backdrop" onClick={() => setMobailState(false)}></div>
            </div>
        </header>
    );
};

export default Header;
