import React, { Fragment, useState } from 'react';
import Header from '../../components/header/Header';
import PageTitle from '../../components/pagetitle/PageTitle'
import Scrollbar from '../../components/scrollbar/scrollbar'
import Footer from '../../components/footer/Footer';
import aImg from '../../images/about/hatbaliya-office.jpg'
import aImg2 from '../../images/about/it-pic.jpeg'

import PolicySection from './Policy';
import WhyUs from './WhyUs';
import FeaturesSection from '../../components/FeaturesSection/FeaturesSection';
import TeamSection from '../../components/TeamSection/TeamSection';
import CtaSection from '../../components/CtaSection/CtaSection';
import VisionMission from './VisionMission';
import CoreValues from './CoreValues';
import Timeline from './Timeline';
import StatsSection from '../../components/StatsSection/StatsSection';
import Testimonial from '../../components/Testimonial/Testimonial';
import PartnerSection from '../../components/PartnerSection';


const AboutUsPage = (props) => {


    return (
        <Fragment>
            <Header />
            <main>
                <PageTitle pageTitle={'About Us'} pagesub={'Creative IT Agency 😃'} pageTop={'About'}/>
                
                {/* Intro Section */}
                <section className="intro_about_section section_space bg-light">
                    <div className="intro_about_content">
                        <div className="container">
                            <div className="row g-4">
                                <div className="col-lg-8">
                                    <div className="image_wrap h-100">
                                        <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=800&q=80" alt="Indian IT professionals collaborating" className="rounded-4 shadow h-100 object-fit-cover w-100" />
                                    </div>
                                </div>
                                <div className="col-lg-4">
                                    <div className="image_wrap position-relative h-100">
                                        <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80" alt="Indian professional working" className="rounded-4 shadow h-100 object-fit-cover w-100" />

                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="container mt-5 pt-lg-4">
                        <div className="heading_block mb-0">
                            <div className="row justify-content-lg-between align-items-center">
                                <div className="col-lg-5">
                                    <div className="heading_focus_text mb-3">
                                        About
                                        <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 ms-2">Hatbaliya Technologies</span>
                                    </div>
                                    <h2 className="heading_text mb-0 display-6 fw-bold">
                                        Innovative IT Solutions for <span className="text-primary">Global Growth</span>
                                    </h2>
                                </div>
                                <div className="col-lg-6">
                                    <p className="heading_description mb-0 fs-5 text-muted lh-base mt-4 mt-lg-0">
                                    Welcome to <b>Hatbaliya Technologies</b>, a leading IT powerhouse based in <b>India</b>. We specialize in bespoke technology solutions that help businesses unlock their potential and achieve exceptional growth through expert digital transformation.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* Founder Message Section */}
                <section id="founder" className="founder_message_section section_space bg-white">
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col-lg-6">
                                <div className="founder_image position-relative">
                                    <div className="main_image">
                                        <img src={require('../../images/team/teams.jpeg')} alt="Aashu Sharma - Founder" className="rounded-4 shadow-lg w-100 object-fit-cover" style={{maxHeight: '500px'}} />
                                    </div>
                                    {/* Removed the unwanted founder_badge box as requested */}
                                </div>
                            </div>
                            <div className="col-lg-6 ps-lg-5 mt-5 mt-lg-0">
                                <div className="heading_block mb-4">
                                    {/* Removed the small focus badge box as requested */}
                                    <h2 className="heading_text display-5 fw-bold mt-3">Leading with <span className="text-primary">Vision & Purpose</span></h2>
                                </div>
                                <p className="fs-5 text-muted mb-4 italic" style={{fontStyle: 'italic'}}>
                                    "Our goal at Hatbaliya Technologies is to redefine how technology empowers human potential. We believe in building not just tools, but foundations for growth that are sustainable, ethical, and world-class right here from India."
                                </p>
                                <p className="text-muted mb-5">
                                    Since our inception, we have been driven by a single-minded focus: solving the hardest problems with the simplest, most elegant technology. Today, Hatbaliya stands as a testament to what happens when innovation meets dedication.
                                </p>
                                <div className="signature">
                                    <h4 className="fw-bold mb-0">Aashu Sharma</h4>
                                    <p className="text-primary small fw-bold">Founder & CEO, Hatbaliya Technologies</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <StatsSection />
                
                <VisionMission />
                
                <FeaturesSection />

                <CoreValues />

                <WhyUs />

                <Timeline />

                <TeamSection />

                <Testimonial />

                <div className="section_space pb-0 bg-white">
                    <div className="container">
                        <div className="heading_block text-center mb-5">
                            <h2 className="heading_text fw-bold">Trusted by Industry <span className="text-primary">Leaders</span></h2>
                        </div>
                        <PartnerSection />
                    </div>
                </div>

                <CtaSection />
            </main>
            <Footer />
            <Scrollbar />

        </Fragment>
    )
};
export default AboutUsPage;
