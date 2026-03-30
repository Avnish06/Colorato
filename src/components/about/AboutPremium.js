import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Fade } from 'react-awesome-reveal';

import about1 from '../../images/about/hatbaliya-office.jpg';
import about2 from '../../images/about/about_image_11.webp';
import about3 from '../../images/about/about_image_10.webp';
import './AboutPremium.css';


const AboutPremium = () => {


    const ClickHandler = () => {
        window.scrollTo(10, 0);
    };

    return (
        <section className="about_section_premium">
            <div className="container">
                <div className="row align-items-center">
                    {/* Left: Images Column */}
                    <div className="col-lg-6 mb-5 mb-lg-0">
                        <Fade direction="left" duration={1500} triggerOnce>
                            <div className="premium_about_image_wrap">
                                <img src={about1} alt="Large Office View" className="main_about_img" />
                                <Fade direction="up" delay={500} duration={2000} triggerOnce>
                                    <img src={about2} alt="Modern Workspace" className="offset_about_img" />
                                </Fade>
                            </div>
                        </Fade>
                    </div>

                    {/* Right: Content Column with the stylish border */}
                    <div className="col-lg-6">
                        <Fade direction="up" duration={1800} triggerOnce>
                            <div className="aesthetic_border_text">
                                <div className="premium_about_badge">
                                    <span role="img" aria-label="smiley">😃</span> We are Colorato
                                </div>
                                
                                <h2 className="premium_about_title">
                                    Transforming Vision into <br />
                                    <span>Digital Reality</span>
                                </h2>

                                <p className="premium_about_desc">
                                    Welcome to <strong>Colorato</strong>, a leading IT company based in the heart of <strong>Dubai Burj Khalifa</strong>. We specialize in offering innovative and bespoke technology solutions that cater to businesses of all sizes. As a Trusted partner in digital transformation, we help organizations <strong>unlock their potential</strong> and achieve exceptional growth through our expert services.
                                </p>

                                <ul className="premium_icon_list">
                                    <Fade direction="up" delay={300} cascade damping={0.2} triggerOnce duration={2000}>
                                        <li><i className="fa-solid fa-circle-check"></i> Grow your business the right way.</li>
                                        <li><i className="fa-solid fa-circle-check"></i> Data-driven growth strategies that work.</li>
                                        <li><i className="fa-solid fa-circle-check"></i> Helping you stay ahead of the curve.</li>
                                    </Fade>
                                </ul>

                                <div className="premium_about_btns">
                                    <Link onClick={ClickHandler} to="/pricing" className="btn_premium_orange">
                                        Get Started
                                    </Link>
                                    

                                </div>
                            </div>
                        </Fade>
                    </div>
                </div>
            </div>


        </section>
    );
};

export default AboutPremium;
