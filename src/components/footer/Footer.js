import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import './Footer.scss'
import ColoratoHeroLogo from '../../images/hero/hero_main_logo_real.png'

const ClickHandler = () => {
    window.scrollTo(10, 0);
}

const Footer = (props) => {
    const [settings, setSettings] = useState({
        email: 'hello@coloratoglobal.com',
        officeLocation: 'Dubai & Noida',
        aboutTitle: 'About Colorato Global',
        aboutText: 'Colorato Global is an extremely versatile IT company, delivering a wide range of cutting-edge IT services. We specialize in providing innovative, scalable, and efficient solutions that help businesses thrive.',
        facebook: '#',
        instagram: '#',
        linkedin: '#',
        twitter: '#',
        mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.5419922353653!2d77.00477957421681!3d28.49333679039044!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d176dc6daaf15%3A0x5d75332a8770e346!2sColorato%20Technologies!5e0!3m2!1sen!2sin!4v1745584740877!5m2!1sen!2sin',
        copyrightText: '© 2026 Colorato Global. All rights reserved.'
    });

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const { data } = await axios.get('/api/footer-settings');
                if (data) {
                    setSettings({
                        ...settings,
                        ...data
                    });
                }
            } catch (error) {
                console.error("Error fetching footer settings:", error);
            }
        };
        fetchSettings();
    }, []);

    return (
        <footer className="site_footer footer_custom_dark">
            <div className="content_box pt-5 pb-4">
                <div className="container">

                    {/* Header Logo Row - Centered */}
                    <div className="row justify-content-center mb-5 mt-4">
                        <div className="col-auto">
                            <div className="footer_logo_wrap">
                                <div className="footer_logo_circle">
                                    <img src={ColoratoHeroLogo} alt="Colorato Global Logo" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Top Contact Links */}
                    <div className="diract_contact_links d-flex flex-wrap justify-content-center pb-5 mb-5 gap-5 align-items-center" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>

                        <div className="footer_contact_item">
                            <div className="icon_box">
                                <i className="fa-regular fa-envelope"></i>
                            </div>
                            <div className="contact_info">
                                <span className="label">WRITE TO US</span>
                                <h6 className="value">{settings.email}</h6>
                            </div>
                        </div>

                        <div className="contact_divider"></div>

                        <div className="footer_contact_item">
                            <div className="icon_box">
                                <i className="fa-solid fa-location-dot"></i>
                            </div>
                            <div className="contact_info">
                                <span className="label">OUR OFFICE</span>
                                <h6 className="value">{settings.officeLocation}</h6>
                            </div>
                        </div>

                    </div>

                    {/* Main Content Areas */}
                    <div className="footer_main_content pb-4">
                        <div className="row justify-content-between">
                            <div className="col-lg-4 col-md-6 mb-4 footer_lining_col ps-0">
                                <h4 className="text-white mb-4 footer_title_main accent_title">{settings.aboutTitle}</h4>
                                <p className="mb-4 footer_desc_text" style={{ color: 'rgba(255,255,255,0.6)', lineHeight: '1.6' }}>
                                    {settings.aboutText}
                                </p>
                                <div className="footer-social-icons d-flex gap-2">
                                    <a href={settings.facebook} target="_blank" rel="noreferrer" className="social-icon-box"><i className="fa-brands fa-facebook-f"></i></a>
                                    <a href={settings.instagram} target="_blank" rel="noreferrer" className="social-icon-box"><i className="fa-brands fa-instagram"></i></a>
                                    <a href={settings.linkedin} target="_blank" rel="noreferrer" className="social-icon-box"><i className="fa-brands fa-linkedin-in"></i></a>
                                    <a href={settings.twitter} target="_blank" rel="noreferrer" className="social-icon-box"><i className="fa-brands fa-twitter"></i></a>
                                </div>
                            </div>

                            <div className="col-lg-2 col-md-6 mb-4 footer_lining_col">
                                <h4 className="text-white mb-4 footer_title_main">Services</h4>
                                <ul className="list-unstyled custom-footer-links">
                                    <li className="mb-2"><Link onClick={ClickHandler} to="/service">UI/UX Designing</Link></li>
                                    <li className="mb-2"><Link onClick={ClickHandler} to="/service">Website Development</Link></li>
                                    <li className="mb-2"><Link onClick={ClickHandler} to="/service">Digital Marketing</Link></li>
                                    <li className="mb-2"><Link onClick={ClickHandler} to="/service">SEO Optimization</Link></li>
                                    <li className="mb-2"><Link onClick={ClickHandler} to="/service">Custom Software</Link></li>
                                </ul>
                            </div>

                            <div className="col-lg-2 col-md-6 mb-4 footer_lining_col">
                                <h4 className="text-white mb-4 footer_title_main">Quick Links</h4>
                                <ul className="list-unstyled custom-footer-links">
                                    <li className="mb-2"><Link onClick={ClickHandler} to="/about">Who we are?</Link></li>
                                    <li className="mb-2"><Link onClick={ClickHandler} to="/pricing">Why Choose us?</Link></li>
                                    <li className="mb-2"><Link onClick={ClickHandler} to="/career">Careers</Link></li>
                                    <li className="mb-2"><Link onClick={ClickHandler} to="/contact">Contact Us</Link></li>
                                </ul>
                            </div>

                            <div className="col-lg-4 col-md-6 mb-4 footer_lining_col">
                                <h4 className="text-white mb-4 footer_title_main">Location</h4>
                                <div className="map-embed-wrap" style={{ borderRadius: '16px', overflow: 'hidden', height: '180px', position: 'relative', border: '1px solid rgba(255,255,255,0.1)' }}>
                                    <iframe
                                        src={settings.mapEmbedUrl}
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) opacity(80%) grayscale(40%)' }}
                                        allowFullScreen=""
                                        loading="lazy"
                                        title="Colorato Global Innovations Location"
                                    ></iframe>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>

            <div className="footer_bottom py-4" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <div className="container d-flex align-items-center justify-content-between">
                    <p className="copyright_text m-0" style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px' }}>
                        {settings.copyrightText}
                    </p>
                    <button
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="back_to_top_btn"
                        style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            background: '#fff',
                            border: 'none',
                            color: '#000',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
                            transition: 'all 0.3s ease'
                        }}
                    >
                        <i className="fa-solid fa-arrow-up"></i>
                    </button>
                </div>
            </div>

        </footer>
    )
}

export default Footer;
