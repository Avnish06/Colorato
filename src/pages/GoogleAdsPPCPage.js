import React, { useState } from 'react';
import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';
import Scrollbar from '../components/scrollbar/scrollbar';
import PageTitle from '../components/pagetitle/PageTitle';
import ServiceSectionDark from '../components/ServiceSectionDark/ServiceSectionDark';
import { Fade, Slide, AttentionSeeker, Zoom, Bounce } from "react-awesome-reveal";
import './ServicePagePremium.css';

// Importing all required images
import BannerImage from '../assets/images/gads.jpg';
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

export default function GoogleAdsPPCPage() {


  return (
    <div className="service-premium-page">
      {/* Decorative Blobs */}
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>

      <Header />
      <main className="page_content position-relative z-1">
        <PageTitle 
            pageTitle="Google Ads & PPC" 
            pagesub="Precision Targeting" 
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
                      <div className="custom-badge mb-3">HIGH-INTENT TRAFFIC</div>
                    </AttentionSeeker>
                    <h1 className="fw-bold text-white display-4">
                      Maximize Your <span className="text-gradient">Advertising ROI</span>
                    </h1>
                    <p className="fs-5 text-light opacity-75 mb-5">
                      Stop wasting budget on clicks that don't convert. Our expert PPC management targets high-intent keywords and crafts compelling ad copy that drives qualified traffic directly to your most valuable conversion points.
                    </p>
                    <div className="d-flex align-items-center gap-4">
                      <a href="/contact" className="btn-premium">
                        Start Your Campaign <i className="fa-solid fa-magnifying-glass-chart ms-2"></i>
                      </a>
                    </div>
                  </div>
                </Fade>
              </div>
              <div className="col-lg-6 mt-5 mt-lg-0">
                <Zoom triggerOnce>
                  <div className="position-relative">
                    <div style={{ padding: '15px', background: 'rgba(255,255,255,0.05)', borderRadius: '35px', backdropFilter: 'blur(10px)' }}>
                        <img src={BannerImage} className="img-fluid rounded-4 shadow-lg" alt="Google Ads & PPC" style={{ borderRadius: '25px' }} />
                    </div>
                    <Bounce delay={500}>

                    </Bounce>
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
                  <div className="custom-badge mb-3">PERFORMANCE ENGINE</div>
                  <h2 className="display-4 fw-bold mb-4 text-white">Precision <span className="text-orange">Execution</span></h2>
                  <p className="body-lg text-light opacity-75">We combine human expertise with data-driven automation to ensure your ad account runs with clinical precision.</p>
                </Fade>
              </div>
            </div>

            <div className="bento-grid mt-5">
               <Slide direction="up" triggerOnce className="bento-item bento-item-large">
                  <div className="d-flex flex-column h-100 justify-content-center">
                    <div className="step-label">STEP 01</div>
                    <h3 className="fw-bold text-white mb-3">Keyword Dominance</h3>
                    <p className="text-light opacity-75 fs-5">We identify the high-converting search terms your competitors missed, building a comprehensive keyword strategy that maximizes visibility while minimizing cost-per-click.</p>
                  </div>
               </Slide>
               <Slide direction="right" triggerOnce className="bento-item">
                    <div className="step-label">STEP 02</div>
                    <h4 className="fw-bold text-white">Research</h4>
                    <p className="text-light opacity-75 small">Deep competitor and audience analysis before the first bid.</p>
               </Slide>
               <Slide direction="up" triggerOnce className="bento-item">
                    <div className="step-label">STEP 03</div>
                    <h4 className="fw-bold text-white">Ad Copy</h4>
                    <p className="text-light opacity-75 small">Compelling storytelling that drives clicks and trust.</p>
               </Slide>
               <Slide direction="left" triggerOnce className="bento-item">
                    <div className="step-label">STEP 04</div>
                    <h4 className="fw-bold text-white">Optimization</h4>
                    <p className="text-light opacity-75 small">Continuous A/B testing of headlines and landing pages.</p>
               </Slide>
               <Slide direction="up" triggerOnce className="bento-item">
                    <div className="step-label">STEP 05</div>
                    <h4 className="fw-bold text-white">Targeting</h4>
                    <p className="text-light opacity-75 small">Granular demographic and geographic ad delivery.</p>
               </Slide>
               <Slide direction="right" triggerOnce className="bento-item">
                    <div className="step-label">STEP 06</div>
                    <h4 className="fw-bold text-white">Reporting</h4>
                    <p className="text-light opacity-75 small">Transparent, real-time ROI and conversion tracking.</p>
               </Slide>
            </div>
          </div>
        </section>

        {/* Technologies - Hex Grid */}
        <section className="section_space">
          <div className="container text-center">
            <Fade direction="up" triggerOnce>
              <div className="custom-badge mb-3">ADVERTISING STACK</div>
              <h2 className="display-5 fw-bold mb-5 text-white">Tools of The <span className="text-orange">Trade</span></h2>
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
                        <h2 className="display-4 fw-bold mb-4 text-white">Search Engine <span className="text-orange">Victory</span></h2>
                        <p className="text-light opacity-75 mb-5 fs-5">We deliver consistent lead flow and sales through battle-tested advertising methodologies.</p>
                    </Fade>
                </div>
            </div>
            
            <div className="row g-4">
              {[
                { icon: 'fa-funnel-dollar', title: 'Lower CPA', desc: 'Drastically reducing your cost-per-acquisition through smart bidding.' },
                { icon: 'fa-user-check', title: 'High Intent', desc: 'Focusing on users ready to purchase or engage with your services.' },
                { icon: 'fa-chart-area', title: 'Scalability', desc: 'Expanding your reach as your business goals and budgets grow.' },
                { icon: 'fa-shield-heart', title: 'Brand Safety', desc: 'Ensuring your ads appear only in high-quality, relevant placements.' }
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
                    <h2 className="display-3 fw-bold mb-4 text-white">Demand <span className="text-orange">Attention</span></h2>
                    <p className="fs-5 text-light opacity-75 mb-5 mx-auto max-800">
                      Why settle for impressions when you can get impact? Let's turn your ad budget into a growth engine.
                    </p>
                    <a href="/contact" className="btn-premium">
                       Launch Your PPC Strategy <i className="fa-solid fa-bullseye ms-2"></i>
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
