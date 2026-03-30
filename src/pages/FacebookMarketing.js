import React, { useState } from 'react';
import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';
import Scrollbar from '../components/scrollbar/scrollbar';
import PageTitle from '../components/pagetitle/PageTitle';
import ServiceSectionDark from '../components/ServiceSectionDark/ServiceSectionDark';
import { Fade, Slide, AttentionSeeker, Zoom, Bounce } from "react-awesome-reveal";
import './ServicePagePremium.css';

// Importing all required images
import BannerImage from '../assets/images/facebookmarketing.jpg';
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

export default function FacebookMarketing() {


  return (
    <div className="service-premium-page">
      {/* Decorative Blobs */}
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>

      <Header />
      <main className="page_content position-relative z-1">
        <PageTitle 
            pageTitle="Facebook Marketing" 
            pagesub="Social Influence" 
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
                      <div className="custom-badge mb-3">META ECOSYSTEM EXPERTISE</div>
                    </AttentionSeeker>
                    <h1 className="fw-bold text-white display-4">
                      Reach Billions with <span className="text-gradient">Precision Ads</span>
                    </h1>
                    <p className="fs-5 text-light opacity-75 mb-5">
                      Facebook is the world's largest social laboratory. We leverage Meta's powerful targeting tools to put your brand in front of the exact people most likely to buy, using creative storytelling that stops the scroll and starts the sale.
                    </p>
                    <div className="d-flex align-items-center gap-4">
                      <a href="/contact" className="btn-premium">
                        Scale Your Brand <i className="fa-brands fa-facebook-f ms-2"></i>
                      </a>
                    </div>
                  </div>
                </Fade>
              </div>
              <div className="col-lg-6 mt-5 mt-lg-0">
                <Zoom triggerOnce>
                  <div className="position-relative">
                    <div style={{ padding: '15px', background: 'rgba(255,255,255,0.05)', borderRadius: '35px', backdropFilter: 'blur(10px)' }}>
                        <img src={BannerImage} className="img-fluid rounded-4 shadow-lg" alt="Facebook Marketing" style={{ borderRadius: '25px' }} />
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
                  <div className="custom-badge mb-3">ADVERTISING BLUEPRINT</div>
                  <h2 className="display-4 fw-bold mb-4 text-white">Full-Funnel <span className="text-orange">Reach</span></h2>
                  <p className="body-lg text-light opacity-75">Our approach covers everything from initial awareness to high-conversion remarketing.</p>
                </Fade>
              </div>
            </div>

            <div className="bento-grid mt-5">
               <Slide direction="up" triggerOnce className="bento-item bento-item-large">
                  <div className="d-flex flex-column h-100 justify-content-center">
                    <i className="fa-solid fa-users-viewfinder"></i>
                    <h3 className="fw-bold text-white mb-3">Hyper-Targeted Auditing</h3>
                    <p className="text-light opacity-75 fs-5">We go deep into Facebook's audience data, identifying the specific interests, behaviors, and demographics of your most profitable customers. This ensures every ad dollar is spent reaching people with a genuine need for your product.</p>
                  </div>
               </Slide>
               <Slide direction="right" triggerOnce className="bento-item">
                    <i className="fa-solid fa-object-ungroup"></i>
                    <h4 className="fw-bold text-white">Creative Design</h4>
                    <p className="text-light opacity-75 small">Winning ad visuals that capture attention and drive clicks.</p>
               </Slide>
               <Slide direction="up" triggerOnce className="bento-item">
                    <i className="fa-solid fa-copy"></i>
                    <h4 className="fw-bold text-white">Ad Copywriting</h4>
                    <p className="text-light opacity-75 small">Persuasive messaging that speaks directly to user pain points.</p>
               </Slide>
               <Slide direction="left" triggerOnce className="bento-item">
                    <i className="fa-solid fa-sliders"></i>
                    <h4 className="fw-bold text-white">Management</h4>
                    <p className="text-light opacity-75 small">Daily bid adjustments and budget optimization for ROI.</p>
               </Slide>
               <Slide direction="up" triggerOnce className="bento-item">
                    <i className="fa-solid fa-repeat"></i>
                    <h4 className="fw-bold text-white">Retargeting</h4>
                    <p className="text-light opacity-75 small">Staying top-of-mind for users who have visited your site.</p>
               </Slide>
               <Slide direction="right" triggerOnce className="bento-item">
                    <i className="fa-solid fa-chart-simple"></i>
                    <h4 className="fw-bold text-white">Reporting</h4>
                    <p className="text-light opacity-75 small">Transparent data on reach, engagement, and conversions.</p>
               </Slide>
            </div>
          </div>
        </section>

        {/* Technologies - Hex Grid */}
        <section className="section_space">
          <div className="container text-center">
            <Fade direction="up" triggerOnce>
              <div className="custom-badge mb-3">META ADS STACK</div>
              <h2 className="display-5 fw-bold mb-5 text-white">Integrated <span className="text-orange">Intelligence</span></h2>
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
                        <h2 className="display-4 fw-bold mb-4 text-white">Scalable <span className="text-orange">Revenue</span></h2>
                        <p className="text-light opacity-75 mb-5 fs-5">We deliver predictable growth through battle-tested Facebook advertising models.</p>
                    </Fade>
                </div>
            </div>
            
            <div className="row g-4">
              {[
                { icon: 'fa-chart-area', title: 'Explosive Reach', desc: 'Expanding your brand awareness to millions of potential customers.' },
                { icon: 'fa-money-bill-transfer', title: 'Better ROAS', desc: 'Maximizing your return on ad spend with smart campaign structures.' },
                { icon: 'fa-user-tag', title: 'Quality Leads', desc: 'Connecting you with users who are genuinely interested in your offer.' },
                { icon: 'fa-gauge-high', title: 'Fast Results', desc: 'Driving traffic and sales from the very first day of launch.' }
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
                    <h2 className="display-3 fw-bold mb-4 text-white">Conquer Your <span className="text-orange">Newsfeed</span></h2>
                    <p className="fs-5 text-light opacity-75 mb-5 mx-auto max-800">
                      Why blend in when you can stand out? Let's build a Facebook strategy that makes your competitors jealous.
                    </p>
                    <a href="/contact" className="btn-premium">
                       Ignite Your Meta Growth <i className="fa-solid fa-rocket ms-2"></i>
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
