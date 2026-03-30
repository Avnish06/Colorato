import React, { useState } from 'react';
import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';
import Scrollbar from '../components/scrollbar/scrollbar';
import PageTitle from '../components/pagetitle/PageTitle';
import ServiceSectionDark from '../components/ServiceSectionDark/ServiceSectionDark';
import { Fade, Slide, AttentionSeeker, Zoom, Bounce } from "react-awesome-reveal";
import './ServicePagePremium.css';

// Importing all required images
import BannerImage from '../assets/images/email.jpg';
import PHPIcon from '../assets/icons/php.png';
import JSIcon from '../assets/icons/javascript.png';
import MySQLIcon from '../assets/icons/mysql.png';
import TypeScriptIcon from '../assets/icons/typescript.png';
import PythonIcon from '../assets/icons/python.png';
import PostgreSQLIcon from '../assets/icons/postgresql.png';
import ReactJsIcon from '../assets/icons/reactjs.png';
import LaravelIcon from '../assets/icons/laravel.png';
import img1 from '../images/hero/it-pic.jpeg';
import img2 from '../images/hero/it4.jpg';
import img3 from '../images/hero/office.png';

export default function EmailSMSMarketingPage() {


  return (
    <div className="service-premium-page">
      {/* Decorative Blobs */}
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>

      <Header />
      <main className="page_content position-relative z-1">
        <PageTitle 
            pageTitle="Email & SMS" 
            pagesub="Direct Engagement" 
            pageTop="Services" 
        />

        {/* Hero Section */}
        <section className="section_space pb-0">
          <div className="container">
            <div className="row align-items-center mb-5">
              <div className="col-lg-6">
                <Fade direction="left" triggerOnce>
                  <div className="hero-content pe-lg-5">
                    <AttentionSeeker effect="pulse" triggerOnce>
                      <div className="custom-badge mb-3">DIRECT-TO-CONSUMER REACH</div>
                    </AttentionSeeker>
                    <h1 className="fw-bold text-white display-4">
                      Connect with Your <span className="text-gradient">Audience Directly</span>
                    </h1>
                    <p className="fs-5 text-light opacity-75 mb-5">
                      Cut through the noise of social algorithms. Our Email and SMS marketing strategies build a direct line of communication with your customers, delivering personalized value that drives immediate action and long-term brand loyalty.
                    </p>
                    <div className="d-flex align-items-center gap-4">
                      <a href="/contact" className="btn-premium">
                        Start Messaging <i className="fa-solid fa-paper-plane ms-2"></i>
                      </a>
                    </div>
                  </div>
                </Fade>
              </div>
              <div className="col-lg-6 mt-5 mt-lg-0">
                <Zoom triggerOnce>
                  <div className="position-relative">
                    <div style={{ padding: '15px', background: 'rgba(255,255,255,0.05)', borderRadius: '35px', backdropFilter: 'blur(10px)' }}>
                        <img src={BannerImage} className="img-fluid rounded-4 shadow-lg" alt="Email & SMS Marketing" style={{ borderRadius: '25px' }} />
                    </div>

                  </div>
                </Zoom>
              </div>
            </div>
          </div>


        </section>

        {/* Bento Process Section */}
        <section className="section_space">
          <div className="container">
            <div className="row justify-content-center text-center mb-5">
              <div className="col-lg-8">
                <Fade direction="up" triggerOnce>
                  <div className="custom-badge mb-3">RETENTION ENGINE</div>
                  <h2 className="display-4 fw-bold mb-4 text-white">Precision <span className="text-orange">Messaging</span></h2>
                  <p className="body-lg text-light opacity-75">We don't just send messages; we engineer intelligent communication flows that respect the user journey.</p>
                </Fade>
              </div>
            </div>

            <div className="bento-grid mt-5">
               <Slide direction="up" triggerOnce className="bento-item bento-item-large">
                  <div className="d-flex flex-column h-100 justify-content-center">
                    <i className="fa-solid fa-envelope-open-text"></i>
                    <h3 className="fw-bold text-white mb-3">Lifecycle Automation</h3>
                    <p className="text-light opacity-75 fs-5">We build complex automation flows that trigger based on user behavior—abandoned carts, post-purchase follow-ups, and re-engagement series—ensuring your brand stays top-of-mind at the perfect moment.</p>
                  </div>
               </Slide>
               <Slide direction="right" triggerOnce className="bento-item">
                    <i className="fa-solid fa-users-viewfinder"></i>
                    <h4 className="fw-bold text-white">Segmentation</h4>
                    <p className="text-light opacity-75 small">Dividing your audience into high-value groups for better targeting.</p>
               </Slide>
               <Slide direction="up" triggerOnce className="bento-item">
                    <i className="fa-solid fa-signature"></i>
                    <h4 className="fw-bold text-white">Personalization</h4>
                    <p className="text-light opacity-75 small">Hyper-relevant content tailored to individual user preferences.</p>
               </Slide>
               <Slide direction="left" triggerOnce className="bento-item">
                    <i className="fa-solid fa-vial-circle-check"></i>
                    <h4 className="fw-bold text-white">A/B Testing</h4>
                    <p className="text-light opacity-75 small">Optimizing subject lines and copy for maximum open rates.</p>
               </Slide>
               <Slide direction="up" triggerOnce className="bento-item">
                    <i className="fa-solid fa-mobile-screen-button"></i>
                    <h4 className="fw-bold text-white">SMS Alerts</h4>
                    <p className="text-light opacity-75 small">Immediate, time-sensitive reach for urgent promotions.</p>
               </Slide>
               <Slide direction="right" triggerOnce className="bento-item">
                    <i className="fa-solid fa-magnifying-glass-chart"></i>
                    <h4 className="fw-bold text-white">ROI Tracking</h4>
                    <p className="text-light opacity-75 small">Attributing every click to a specific business outcome.</p>
               </Slide>
            </div>
          </div>
        </section>

        {/* Technologies - Hex Grid */}
        <section className="section_space">
          <div className="container text-center">
            <Fade direction="up" triggerOnce>
              <div className="custom-badge mb-3">MESSAGING ECOSYSTEM</div>
              <h2 className="display-5 fw-bold mb-5 text-white">Integrated <span className="text-orange">Platforms</span></h2>
            </Fade>

            <div className="row g-4 justify-content-center mt-4">
              {[
                { icon: PHPIcon, name: 'PHP' },
                { icon: LaravelIcon, name: 'Laravel' },
                { icon: MySQLIcon, name: 'MySQL' },
                { icon: ReactJsIcon, name: 'React' },
                { icon: JSIcon, name: 'JavaScript' },
                { icon: PostgreSQLIcon, name: 'PostgreSQL' },
                { icon: TypeScriptIcon, name: 'TypeScript' },
                { icon: PythonIcon, name: 'Python' }
              ].map((tech, index) => (
                <div className="col-lg-2 col-md-3 col-6" key={index}>
                  <AttentionSeeker effect="pulse" delay={index * 100}>
                    <div className="tech-item">
                      <div className="hex-container shadow-orange">
                        <img src={tech.icon} alt={tech.name} />
                      </div>
                      <p className="text-white mt-3 fw-bold">{tech.name}</p>
                    </div>
                  </AttentionSeeker>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Outcomes - Premium Glass Cards */}
        <section className="section_space">
          <div className="container">
            <div className="row align-items-center mb-5">
                <div className="col-lg-6">
                    <Fade direction="left" triggerOnce>
                        <div className="custom-badge mb-3">OUTCOMES</div>
                        <h2 className="display-4 fw-bold mb-4 text-white">Direct <span className="text-orange">Impact</span></h2>
                        <p className="text-light opacity-75 mb-5 fs-5">We deliver consistent results that bypass middle-man platforms and build your first-party data assets.</p>
                    </Fade>
                </div>
            </div>
            
            <div className="row g-4">
              {[
                { icon: 'fa-percentage', title: 'Stunning ROI', desc: 'Industry-leading returns on your direct messaging investments.' },
                { icon: 'fa-user-plus', title: 'Customer Loyalty', desc: 'Building deep relationships through consistent, high-value contact.' },
                { icon: 'fa-bolt-lightning', title: 'Instant Sales', desc: 'Driving rapid revenue through time-sensitive SMS and Email blasts.' },
                { icon: 'fa-shield-check', title: 'GDPR Compliant', desc: 'Ensuring all data collection and messaging meets global standards.' }
              ].map((item, i) => (
                <div className="col-lg-3 col-md-6" key={i}>
                  <Fade direction="up" delay={i * 150} triggerOnce>
                    <div className="glass-card">
                      <div className="icon-circle">
                         <i className={`fa-solid ${item.icon}`}></i>
                      </div>
                      <h4 className="fw-bold text-white mb-3">{item.title}</h4>
                      <p className="text-light opacity-50 small mb-0">{item.desc}</p>
                    </div>
                  </Fade>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Success Gallery */}
        <section className="section_space pb-0">
           <div className="container">
              <Fade triggerOnce>
                <div className="row g-4">
                    <div className="col-md-4">
                        <img src={img1} className="img-fluid rounded-5 shadow-lg " alt="Gallery 1" style={{ height: '400px', objectFit: 'cover', border: '1px solid rgba(255,255,255,0.05)' }} />
                    </div>
                    <div className="col-md-4">
                        <img src={img2} className="img-fluid rounded-5 shadow-lg mt-md-5" alt="Gallery 2" style={{ height: '400px', objectFit: 'cover', border: '1px solid rgba(255,255,255,0.05)' }} />
                    </div>
                    <div className="col-md-4">
                        <img src={img3} className="img-fluid rounded-5 shadow-lg" alt="Gallery 3" style={{ height: '400px', objectFit: 'cover', border: '1px solid rgba(255,255,255,0.05)' }} />
                    </div>
                </div>
              </Fade>
           </div>
        </section>

        {/* Advanced CTA */}
        <section className="section_space">
          <div className="container">
            <AttentionSeeker effect="pulse" delay={2000}>
                <div className="cta-box text-center shadow-lg">
                  <Slide direction="up" triggerOnce>
                    <h2 className="display-3 fw-bold mb-4 text-white">Reach Your <span className="text-orange">Limitless Potential</span></h2>
                    <p className="fs-5 text-light opacity-75 mb-5 mx-auto max-800">
                      Why wait for customers to find you? Go to them with a premium direct messaging strategy that wins.
                    </p>
                    <a href="/contact" className="btn-premium">
                       Ignite Your Messaging Flow <i className="fa-solid fa-comments ms-2"></i>
                    </a>
                  </Slide>
                </div>
            </AttentionSeeker>
          </div>
        </section>

        <ServiceSectionDark />
      </main>
      <Footer />
      <Scrollbar />
    </div>
  );
}
