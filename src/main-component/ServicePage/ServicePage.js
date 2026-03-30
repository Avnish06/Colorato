import React from 'react';
import Header from '../../components/header/Header';
import PageTitle from '../../components/pagetitle/PageTitle'
import Scrollbar from '../../components/scrollbar/scrollbar'
import Footer from '../../components/footer/Footer';
import CtaSection from '../../components/CtaSection/CtaSection';
import srImg from '../../images/about/it-pic.jpeg' 
import ServiceSectionDark from '../../components/ServiceSectionDark/ServiceSectionDark';


const ServicePage = (props) => {
    return (
        <div className="service_theme_dark">
            <Header />
            <main className="page_content">
                <PageTitle pageTitle={'Our Expert Services'}  />
                
                {/* About Services / Life @ Colorato Section */}
                <section className="about_section py-5 overflow-hidden">
                    <div className="container py-lg-5">
                        <div className="row align-items-center g-5">
                            <div className="col-lg-6 order-lg-last">
                                <div className="position-relative">
                                    <div className="glass_image_container rounded-5 p-3">
                                        <img src={srImg} alt="Service Innovation" className="img-fluid rounded-5 shadow-2xl border-white border-opacity-10"/>
                                        <div className="experience_badge">
                                            <div className="num">10+</div>
                                            <div className="text">Years of <br /> Excellence</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className="about_content_v2">
                                    <div className="hiring_badge mb-4">
                                        <span className="dot"></span> Innovation First
                                    </div>
                                    <h2 className="display-4 fw-black text-white mb-4 lh-1">
                                        Empowering Your Business <br />
                                        <span className="text_blue">Through Technology</span>
                                    </h2>
                                    <p className="lead text_white_80 mb-5">
                                        At Colorato Global Innovations, we’ve built a culture where creativity, collaboration, and innovation come naturally. Our team is passionate about pushing the boundaries of technology to solve your most complex challenges.
                                    </p>
                                    <div className="d-flex gap-4 flex-wrap">
                                        <div className="feature_mini_card">
                                            <i className="fa-solid fa-bolt text_blue"></i>
                                            <span>Fast Delivery</span>
                                        </div>
                                        <div className="feature_mini_card">
                                            <i className="fa-solid fa-shield-halved text-success"></i>
                                            <span>Secure Solutions</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Services Section from Landing Page */}
                <div className="bg_dark_gradient py-5">
                    <ServiceSectionDark />
                </div>
                
            </main>
            <CtaSection />
            <Footer />
            <Scrollbar />

            <style jsx>{`
                .service_theme_dark {
                    background-color: #0b1120;
                    color: #ffffff;
                }

                .text_white_80 { color: rgba(255, 255, 255, 0.8) !important; }
                .text_white_60 { color: rgba(255, 255, 255, 0.6) !important; }
                .text_blue { color: #3b82f6 !important; }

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

                .fw-black { font-weight: 900; }

                .glass_image_container {
                    background: rgba(255, 255, 255, 0.05);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255, 255, 255, 0.15);
                }

                .experience_badge {
                    position: absolute;
                    bottom: -30px;
                    right: -20px;
                    background: #3b82f6;
                    color: white;
                    padding: 20px 30px;
                    border-radius: 20px;
                    box-shadow: 0 20px 40px rgba(59, 130, 246, 0.4);
                    display: flex;
                    align-items: center;
                    gap: 15px;
                }

                .experience_badge .num { font-size: 32px; font-weight: 800; line-height: 1; }
                .experience_badge .text { font-size: 13px; font-weight: 600; opacity: 0.9; }

                .feature_mini_card {
                    background: rgba(255, 255, 255, 0.05);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    padding: 12px 20px;
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    font-weight: 600;
                    font-size: 14px;
                }

                .bg_dark_gradient {
                    background: linear-gradient(to bottom, #0b1120, #0f172a);
                }

                .shadow-2xl { box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5); }
            `}</style>
        </div>
    )
};
export default ServicePage;
