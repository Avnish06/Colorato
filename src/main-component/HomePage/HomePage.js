import React, { Fragment } from 'react';
import Header from '../../components/header/Header';
import AnnouncementTicker from '../../components/AnnouncementTicker/AnnouncementTicker';
import Hero from '../../components/hero/hero';
// import FeaturesSection from '../../components/FeaturesSection/FeaturesSection';
import AboutPremium from '../../components/about/AboutPremium';
// import PolicySection from '../../components/PolicySection/PolicySection';
import ServiceSectionDark from '../../components/ServiceSectionDark/ServiceSectionDark';
import FaqSection from '../../components/FaqSection/FaqSection';
import RoadmapSection from '../../components/RoadmapSection/RoadmapSection';
import ProjectSection from '../../components/ProjectSection/ProjectSection';
import Testimonial from '../../components/Testimonial/Testimonial';
import TeamSection from '../../components/TeamSection/TeamSection';
import BlogSectionPremium from '../../components/BlogSection/BlogSectionPremium';
import CtaSection from '../../components/CtaSection/CtaSection';
import ExtendedCtaDark from '../../components/ExtendedCtaDark/ExtendedCtaDark';
import Footer from '../../components/footer/Footer';
import Scrollbar from '../../components/scrollbar/scrollbar';
import DynamicPopup from '../../components/Popup/DynamicPopup';

const HomePage = () => {

    return (
        <Fragment>
            <div>
                <Header />
                <main className="page_content">
                    <Hero />
                    <AboutPremium />
                    <ServiceSectionDark />
                    <FaqSection />
                    <RoadmapSection />
                    
                    <CtaSection />
                </main>
                <ExtendedCtaDark />
                <Footer />
                <Scrollbar />
                <DynamicPopup />
            </div>
        </Fragment>
    )
};
export default HomePage;
