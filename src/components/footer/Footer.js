import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.scss'

const ClickHandler = () => {
    window.scrollTo(10, 0);
}

const Footer = (props) => {
    return (
        <footer className="site_footer footer_custom_dark">
            <div className="content_box pt-5 pb-4">
                <div className="container">
                    
                    {/* Top Contact Links */}
                    <div className="diract_contact_links d-flex flex-wrap justify-content-between pb-5 mb-5">
                        
                        <div className="d-flex align-items-center mb-4 mb-md-0">
                            <div className="icon_circle d-flex align-items-center justify-content-center me-3">
                                <i className="fa-regular fa-envelope"></i>
                            </div>
                            <div>
                                <h6>Write to us</h6>
                                <p className="mb-0 text-white">support@coloratoglobal.com</p>
                            </div>
                        </div>

                        <div className="d-flex align-items-center mb-4 mb-md-0">
                            <div className="icon_circle d-flex align-items-center justify-content-center me-3">
                                <i className="fa-solid fa-location-dot"></i>
                            </div>
                            <div>
                                <h6>Our Office</h6>
                                <p className="mb-0 text-white">Dubai & Noida</p>
                            </div>
                        </div>

                    </div>

                    {/* Main Content Areas */}
                    <div className="footer_main_content pb-4">
                        <div className="row justify-content-between">
                            
                            <div className="col-lg-3 col-md-6 mb-4">
                                <h4 className="text-white mb-4">About Us</h4>
                                <p className="mb-4">
                                    Colorato is an extremely versatile IT company, delivering a wide range of cutting-edge IT services. We specialize in providing innovative, scalable, and efficient solutions that help businesses thrive.
                                </p>
                                <div className="footer-social-icons d-flex gap-3">
                                    <a href="https://www.facebook.com/colorato" target="_blank" rel="noopener noreferrer" className="social-icon facebook">
                                        <i className="fa-brands fa-facebook-f"></i>
                                    </a>
                                    <a href="https://www.instagram.com/colorato" target="_blank" rel="noopener noreferrer" className="social-icon instagram">
                                        <i className="fa-brands fa-instagram"></i>
                                    </a>
                                    <a href="https://www.linkedin.com/in/colorato" target="_blank" rel="noopener noreferrer" className="social-icon linkedin">
                                        <i className="fa-brands fa-linkedin-in"></i>
                                    </a>
                                    <a href="https://x.com/colorato" target="_blank" rel="noopener noreferrer" className="social-icon x-twitter" style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                                        <svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/>
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        
                            <div className="col-lg-2 col-md-6 mb-4">
                                <h4 className="text-white mb-4">Services</h4>
                                <ul className="list-unstyled custom-footer-links">
                                    <li className="mb-2"><Link onClick={ClickHandler} to="/service">UI/UX Designing</Link></li>
                                    <li className="mb-2"><Link onClick={ClickHandler} to="/service">Website Development</Link></li>
                                    <li className="mb-2"><Link onClick={ClickHandler} to="/service">Digital Marketing</Link></li>
                                    <li className="mb-2"><Link onClick={ClickHandler} to="/service">SEO Optimization</Link></li>
                                    <li className="mb-2"><Link onClick={ClickHandler} to="/service">Custom Software</Link></li>
                                </ul>
                            </div>

                            <div className="col-lg-2 col-md-6 mb-4">
                                <h4 className="text-white mb-4">Quick Links</h4>
                                <ul className="list-unstyled custom-footer-links">
                                    <li className="mb-2"><Link onClick={ClickHandler} to="/about">About Us</Link></li>
                                    <li className="mb-2"><Link onClick={ClickHandler} to="/pricing">Why Choose us?</Link></li>
                                    <li className="mb-2"><Link onClick={ClickHandler} to="/career">Careers</Link></li>
                                    <li className="mb-2"><Link onClick={ClickHandler} to="/contact">Contact Us</Link></li>
                                </ul>
                            </div>

                            <div className="col-lg-3 col-md-6 mb-4">
                                <h4 className="text-white mb-4">Location</h4>
                                <div className="map-embed-wrap" style={{ borderRadius: '16px', overflow: 'hidden', height: '180px', position: 'relative', border: '1px solid rgba(255,255,255,0.1)' }}>
                                    <iframe 
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.5419922353653!2d77.00477957421681!3d28.49333679039044!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d176dc6daaf15%3A0x5d75332a8770e346!2sColorato%20Technologies!5e0!3m2!1sen!2sin!4v1745584740877!5m2!1sen!2sin"
                                        width="100%" 
                                        height="100%" 
                                        style={{border: 0, filter: 'invert(90%) hue-rotate(180deg) opacity(80%) grayscale(40%)'}} 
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

            <div className="footer_bottom py-4">
                <div className="container d-flex align-items-center justify-content-between">
                    <p className="copyright_text m-0">
                        © 2024 Colorato. All rights reserved.
                    </p>
                </div>
            </div>

        </footer>
    )
}

export default Footer;
;