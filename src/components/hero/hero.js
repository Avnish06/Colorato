import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'
import Bg1 from '../../images/shapes/it_solution_hero_bg_1.svg'
// import Bg2 from '../../images/hero/it-pic.jpeg'
// import heroImg from '../../images/hero/office.png'
import icon from '../../images/icons/icon_stars_trustpilot.svg'
// import avatar3 from '../../images/hero/it4.jpg'
import AnimatedLogo from './AnimatedLogo'

const Hero = () => {
    const [wordIndex, setWordIndex] = useState(0);
    const [dynamicHero, setDynamicHero] = useState(null);

    const words = ["Smart", "Scalable", "Robust", "Secure"];
    // const heroImages = [heroImg, avatar3, Bg2];
    // const displayImages = dynamicHero?.images?.length > 0 ? dynamicHero.images : heroImages;

    useEffect(() => {
        const fetchHero = async () => {
            try {
                const { data } = await fetch('http://localhost:5000/api/settings').then(res => res.json());
                if (data && data.hero) {
                    setDynamicHero(data.hero);
                }
            } catch (error) {
                console.error('Error fetching hero settings:', error);
            }
        };
        fetchHero();

        const wordInterval = setInterval(() => {
            setWordIndex((prev) => (prev + 1) % words.length);
        }, 2000);

        return () => {
            clearInterval(wordInterval);
        }
    }, [words.length]);

    return (
        <section className="hero_section section_space bg-light position-relative overflow-hidden">
            <div className="container position-relative z-1">
                <div className="row align-items-start">
                    <div className="col-lg-6">
                        <div className="hero_content_wrapper" style={{ position: 'relative', left: '-30px' }}>
                            <div className="badge border border-primary text-primary mb-3 py-2 px-3 rounded-pill bg-white shadow-sm hero-fade-up">
                                👋 Welcome to Colorato
                            </div>
                            <h1 className="display-4 fw-bold mb-4 text-dark hero-fade-up" style={{ animationDelay: '0.1s' }}>
                                {dynamicHero?.heading ? (
                                    dynamicHero.heading.split(',').map((part, i) => (
                                        <React.Fragment key={i}>
                                            {part}
                                            {i === 0 && <br />}
                                        </React.Fragment>
                                    ))
                                ) : (
                                    <>Innovating Tomorrow with <br /></>
                                )}
                                <span className="text-gradient dynamic-text-switch">
                                    {words[wordIndex]},
                                </span> <br />
                                IT Solutions.
                            </h1>
                            <p className="lead mb-5 text-muted hero-fade-up" style={{ animationDelay: '0.2s' }}>
                                {dynamicHero?.description || 'From custom software to powerful digital strategies — we help businesses thrive in the tech-driven world.'}
                            </p>
                            <div className="btns_group d-flex gap-3 align-items-center">
                                <Link className="btn btn-primary btn-lg px-4 py-3" to="/contact">
                                    Get Started <i className="fa-solid fa-arrow-right ms-2"></i>
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6 mt-5 mt-lg-0">
                        <div className="hero_image_container composition-wrapper position-relative hero-img-animate">
                            
                            {/* The overlapping aesthetic collage */}
                            <AnimatedLogo className="animated-hero-logo" />
                            
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Marquee / Running Review Section */}
            <div className="hero-bottom-marquee mt-5 pt-4 pb-2 border-top">
                <div className="marquee-container d-flex overflow-hidden w-100">
                    <div className="marquee-content d-flex align-items-center">
                        {/* Duplicate content 4 times for infinite loop */}
                        {[1, 2, 3, 4].map((item) => (
                            <div key={item} className="review_info d-flex align-items-center gap-3 px-5">
                                <div className="avatar-group d-flex">
                                    <div className="avatar__initial bg-dark text-white rounded-circle border border-2 border-white d-flex align-items-center justify-content-center fw-bold small" style={{width: '40px', height: '40px'}}>AB</div>
                                    <div className="avatar__initial bg-primary text-white rounded-circle border border-2 border-white d-flex align-items-center justify-content-center fw-bold small ms-n2" style={{width: '40px', height: '40px', marginLeft: '-12px'}}>PK</div>
                                    <div className="avatar__initial bg-secondary-dark text-white rounded-circle border border-2 border-white d-flex align-items-center justify-content-center fw-bold small ms-n2" style={{width: '40px', height: '40px', marginLeft: '-12px', backgroundColor: '#2B4A82'}}>RJ</div>
                                    <div className="avatar__initial bg-primary text-white rounded-circle border border-2 border-white d-flex align-items-center justify-content-center fw-bold small ms-n2" style={{width: '40px', height: '40px', marginLeft: '-12px'}}>SM</div>
                                    <div className="avatar__initial bg-light text-dark rounded-circle border border-2 border-white d-flex align-items-center justify-content-center fw-bold small ms-n2" style={{width: '40px', height: '40px', marginLeft: '-12px', fontSize: '11px'}}>+496</div>
                                </div>
                                <div className="d-flex flex-column justify-content-center">
                                    <div className="stars text-warning mb-1" style={{ fontSize: '13px' }}>
                                        <i className="fa-solid fa-star me-1"></i>
                                        <i className="fa-solid fa-star me-1"></i>
                                        <i className="fa-solid fa-star me-1"></i>
                                        <i className="fa-solid fa-star me-1"></i>
                                        <i className="fa-solid fa-star"></i>
                                    </div>
                                    <div className="review_text text-muted text-nowrap" style={{ fontSize: '13px', fontWeight: 500 }}>
                                        Rated 4.9/5 by 500+ businesses
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;