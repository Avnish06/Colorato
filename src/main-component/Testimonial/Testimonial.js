import React, { Fragment } from 'react';
import Header from '../../components/header/Header';
import PageTitle from '../../components/pagetitle/PageTitle';
import Scrollbar from '../../components/scrollbar/scrollbar';
import Footer from '../../components/footer/Footer';
import tImg1 from '../../images/team/default-profile-picture1.jpg';
import tImg2 from '../../images/team/default-profile-picture1.jpg';
import tImg3 from '../../images/team/default-profile-picture1.jpg';
import tImg4 from '../../images/team/default-profile-picture1.jpg';
import Bg from '../../images/shapes/bg_pattern_2.svg';
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import { Fade, Slide } from "react-awesome-reveal";

const testimonial = [
    {
        id: '01',
        tImg: tImg1,
        Title: 'Expert Solutions',
        Des: "As a startup, we needed a technology partner who could help us bring our vision to life. Colorato Global Innovations exceeded our expectations with their innovative solutions and proactive approach.",
        Name: 'Dr. Romil Singhal',
        sub: 'Prosthodontist, i-Smile Dental Studio',
        rating: 5
    },
    {
        id: '02',
        tImg: tImg2,
        Title: 'Exceptional Results',
        Des: "We've been partnering with Colorato Global Innovations for several years, and they have consistently delivered exceptional results. Their team's expertise and commitment make them our go-to partner.",
        Name: 'Dr. Mohsin Khan',
        sub: 'Director, KMC City Hospital',
        rating: 5
    },
    {
        id: '03',
        tImg: tImg3,
        Title: 'Seamless Experience',
        Des: "Working with the team was a seamless experience from start to finish. Their professionalism and dedication to customer satisfaction were evident throughout the entire project lifecycle.",
        Name: 'Dr. K.K. Misra',
        sub: 'Director, Kothiwal Dental College',
        rating: 5
    },
    {
        id: '04',
        tImg: tImg4,
        Title: 'Technical Prowess',
        Des: "The team at Colorato Global Innovations surpassed our expectations. Their meticulous project management and technical prowess were exceptional in delivering our complex requirements.",
        Name: 'Dr. Manpreet Singh',
        sub: 'Chairman, IDA Moradabad',
        rating: 5
    }
];

const Testimonial = () => {
    return (
        <Fragment>
            <div className="testimonial_theme_dark">
                <Header />
                <main className="page_content">
                    <PageTitle pageTitle={'Client Success Stories'} />

                    <section className="review_section py-5 overflow-hidden" style={{ backgroundImage: `url(${Bg})`, backgroundAttachment: 'fixed', backgroundSize: 'cover' }}>
                        <div className="container py-lg-5">
                            <div className="heading_block text-center mb-5">
                                <Fade direction="up" cascade triggerOnce>
                                    <div className="hiring_badge mb-3">
                                        <span className="dot"></span> Client Reviews
                                    </div>
                                    <h2 className="display-4 fw-black text-white mb-3">
                                        Trusted by <span className="text_blue">Industry Leaders</span>
                                    </h2>
                                    <p className="text_white_60 max-600 mx-auto body-lg">
                                        Discover how Colorato Global Innovations empowers businesses through innovative solutions and dedicated support.
                                    </p>
                                </Fade>
                            </div>

                            <div className="row">
                                <ResponsiveMasonry columnsCountBreakPoints={{ 350: 1, 750: 1, 991: 2 }}>
                                    <Masonry columnsCount={4} gutter="30px">
                                        {testimonial.map((item, index) => (
                                            <Slide direction="up" triggerOnce delay={index * 100} key={index}>
                                                <div className="testimonial_card_v2 p-4 p-lg-5">
                                                    <div className="card_top_meta mb-4">
                                                        <div className="quote_icon">
                                                            <i className="fa-solid fa-quote-left text_blue"></i>
                                                        </div>
                                                        <div className="star_rating">
                                                            {[...Array(item.rating)].map((_, i) => (
                                                                <i key={i} className="fa-solid fa-star text-warning small me-1"></i>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    
                                                    <h3 className="review_title_v2 text-white mb-4">“{item.Title}”</h3>
                                                    <p className="review_comment_v2 text_white_80 mb-5">{item.Des}</p>
                                                    
                                                    <div className="testimonial_author d-flex align-items-center pt-4 border-top border-white border-opacity-10">
                                                        <div className="author_avatar_v2 me-3">
                                                            <div className="avatar_mask">
                                                                <img src={item.tImg} alt={item.Name} className="img-fluid" />
                                                            </div>
                                                        </div>
                                                        <div className="author_meta">
                                                            <h4 className="author_name_v2 text-white mb-1">{item.Name}</h4>
                                                            <span className="author_sub_v2 text_blue small fw-semibold uppercase">{item.sub}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </Slide>
                                        ))}
                                    </Masonry>
                                </ResponsiveMasonry>
                            </div>
                        </div>
                    </section>
                </main>
                <Footer />
                <Scrollbar />

                <style jsx>{`
                    .testimonial_theme_dark {
                        background-color: #0b1120;
                        color: #ffffff;
                    }

                    .text_white_80 { color: rgba(255, 255, 255, 0.8) !important; }
                    .text_white_60 { color: rgba(255, 255, 255, 0.6) !important; }
                    .text_blue { color: #3b82f6 !important; }
                    .max-600 { max-width: 600px; }
                    .fw-black { font-weight: 900; }
                    .body-lg { font-size: 18px; }

                    .hiring_badge {
                        display: inline-flex;
                        align-items: center;
                        background: rgba(59, 130, 246, 0.1);
                        border: 1px solid rgba(59, 130, 246, 0.3);
                        color: #60a5fa;
                        padding: 8px 16px;
                        border-radius: 100px;
                        font-size: 14px;
                        font-weight: 600;
                    }

                    .hiring_badge .dot {
                        width: 8px;
                        height: 8px;
                        background: #3b82f6;
                        border-radius: 50%;
                        margin-right: 10px;
                        box-shadow: 0 0 10px #3b82f6;
                    }

                    .testimonial_card_v2 {
                        background: rgba(255, 255, 255, 0.03);
                        backdrop-filter: blur(10px);
                        border: 1px solid rgba(255, 255, 255, 0.08);
                        border-radius: 24px;
                        transition: all 0.4s ease;
                        position: relative;
                        overflow: hidden;
                    }

                    .testimonial_card_v2::before {
                        content: '';
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 100%;
                        background: linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, transparent 100%);
                        opacity: 0;
                        transition: opacity 0.4s ease;
                    }

                    .testimonial_card_v2:hover {
                        transform: translateY(-10px);
                        background: rgba(255, 255, 255, 0.05);
                        border-color: rgba(59, 130, 246, 0.3);
                        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
                    }

                    .testimonial_card_v2:hover::before {
                        opacity: 1;
                    }

                    .card_top_meta {
                        display: flex;
                        justify-content: space-between;
                        align-items: flex-start;
                    }

                    .quote_icon i {
                        font-size: 40px;
                        opacity: 0.2;
                    }

                    .review_title_v2 {
                        font-size: 24px;
                        font-weight: 700;
                        line-height: 1.3;
                    }

                    .review_comment_v2 {
                        font-size: 16px;
                        line-height: 1.8;
                        font-style: italic;
                    }

                    .author_avatar_v2 {
                        width: 60px;
                        height: 60px;
                        position: relative;
                    }

                    .avatar_mask {
                        width: 100%;
                        height: 100%;
                        border-radius: 16px;
                        overflow: hidden;
                        border: 2px solid rgba(59, 130, 246, 0.3);
                        padding: 2px;
                        background: rgba(59, 130, 246, 0.1);
                    }

                    .avatar_mask img {
                        width: 100%;
                        height: 100%;
                        object-fit: cover;
                        border-radius: 12px;
                    }

                    .author_name_v2 {
                        font-size: 18px;
                        font-weight: 700;
                    }

                    .author_sub_v2 {
                        letter-spacing: 1px;
                        opacity: 0.9;
                    }

                    .uppercase { text-transform: uppercase; }
                `}</style>
            </div>
        </Fragment>
    );
}

export default Testimonial;
