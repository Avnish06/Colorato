import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Fade } from 'react-awesome-reveal';
import axios from 'axios';

import about1 from '../../images/about/hatbaliya-office.jpg';
import about2 from '../../images/about/about_image_11.webp';
import about3 from '../../images/about/about_image_10.webp';
import './AboutPremium.css';


const AboutPremium = () => {
    const [content, setContent] = useState({
        badge: 'We are Colorato',
        title: 'Transforming Vision into',
        titleHighlight: 'Digital Reality',
        description: 'Welcome to <strong>Colorato</strong>, a leading IT company based in the heart of <strong>Dubai Burj Khalifa</strong>. We specialize in offering innovative and bespoke technology solutions that cater to businesses of all sizes. As a Trusted partner in digital transformation, we help organizations <strong>unlock their potential</strong> and achieve exceptional growth through our expert services.',
        bulletPoints: [
            'Grow your business the right way.',
            'Data-driven growth strategies that work.',
            'Helping you stay ahead of the curve.'
        ],
        buttonText: 'Get Started',
        buttonLink: '/pricing',
        mainImage: '',
        secondaryImage: ''
    });

    useEffect(() => {
        const fetchContent = async () => {
            try {
                const { data } = await axios.get('/api/about-section');
                if (data && data.title) {
                    // Split title to separate the highlighted part
                    const highlight = data.titleHighlight || 'Digital Reality';
                    const titleBase = data.title.replace(highlight, '').trim();
                    setContent({
                        badge: data.badge || 'We are Colorato',
                        title: titleBase,
                        titleHighlight: highlight,
                        description: data.description || content.description,
                        bulletPoints: data.bulletPoints && data.bulletPoints.length > 0 ? data.bulletPoints : content.bulletPoints,
                        buttonText: data.buttonText || 'Get Started',
                        buttonLink: data.buttonLink || '/pricing',
                        mainImage: data.mainImage || '',
                        secondaryImage: data.secondaryImage || ''
                    });
                }
            } catch (error) {
                // Silently fall back to defaults
            }
        };
        fetchContent();
    }, []);

    const ClickHandler = () => {
        window.scrollTo(10, 0);
    };

    const mainImg = content.mainImage || about1;
    const secondaryImg = content.secondaryImage || about2;

    return (
        <section className="about_section_premium">
            <div className="container">
                <div className="row align-items-center">
                    {/* Left: Images Column */}
                    <div className="col-lg-6 mb-5 mb-lg-0">
                        <Fade direction="left" duration={1500} triggerOnce>
                            <div className="premium_about_image_wrap">
                                <img src={mainImg} alt="Large Office View" className="main_about_img" />
                                <Fade direction="up" delay={500} duration={2000} triggerOnce>
                                    <img src={secondaryImg} alt="Modern Workspace" className="offset_about_img" />
                                </Fade>
                            </div>
                        </Fade>
                    </div>

                    {/* Right: Content Column with the stylish border */}
                    <div className="col-lg-6">
                        <Fade direction="up" duration={1800} triggerOnce>
                            <div className="aesthetic_border_text">
                                <div className="premium_about_badge">
                                    <span role="img" aria-label="smiley">😃</span> {content.badge}
                                </div>
                                
                                <h2 className="premium_about_title">
                                    {content.title} <span>{content.titleHighlight}</span>
                                </h2>

                                <p className="premium_about_desc" dangerouslySetInnerHTML={{ __html: content.description }} />

                                <ul className="premium_icon_list">
                                    <Fade direction="up" delay={300} cascade damping={0.2} triggerOnce duration={2000}>
                                        {content.bulletPoints.map((point, index) => (
                                            <li key={index}><i className="fa-solid fa-circle-check"></i> {point}</li>
                                        ))}
                                    </Fade>
                                </ul>

                                <div className="premium_about_btns">
                                    <Link onClick={ClickHandler} to={content.buttonLink} className="btn_premium_orange">
                                        {content.buttonText}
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

