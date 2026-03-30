import React, { useState } from 'react';
import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';
import Scrollbar from '../components/scrollbar/scrollbar';
import PageTitle from '../components/pagetitle/PageTitle';
import ServiceSectionDark from '../components/ServiceSectionDark/ServiceSectionDark';
import { Fade, Slide, AttentionSeeker, Zoom, Bounce } from "react-awesome-reveal";
import './ServicePagePremium.css';

// Importing all required images
import BannerImage from '../assets/images/wireframing-banner.jpg';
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

export default function WireframingPrototypingPage() {




  return (
    <div className="service-premium-page">
      {/* Decorative Blobs */}
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>

      <Header />
      <main className="page_content position-relative z-1">
        <PageTitle 
            pageTitle="Wireframing & Prototyping" 
            pagesub="Discovery & Strategy" 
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
                      <div className="custom-badge mb-3">UI/UX ARCHITECTURE</div>
                    </AttentionSeeker>
                    <h1 className="fw-bold text-white display-4">
                      The Foundation of <span className="text-gradient">Digital Success</span>
                    </h1>
                    <p className="fs-5 text-light opacity-75 mb-5">
                      Before we write a single line of code, we map out the entire user journey. Our expert wireframing and prototyping services minimize risk and maximize engagement by validating every interaction.
                    </p>
                    <div className="d-flex align-items-center gap-4">
                      <a href="/contact" className="btn-premium">
                        Launch Your Concept <i className="fa-solid fa-pen-nib ms-2"></i>
                      </a>
                    </div>
                  </div>
                </Fade>
              </div>
              <div className="col-lg-6 mt-5 mt-lg-0">
                <Zoom triggerOnce>
                  <div className="position-relative">
                    <div style={{ padding: '15px', background: 'rgba(255,255,255,0.05)', borderRadius: '35px', backdropFilter: 'blur(10px)' }}>
                        <img src={BannerImage} className="img-fluid rounded-4 shadow-lg" alt="Wireframing & Prototyping" style={{ borderRadius: '25px' }} />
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
                  <div className="custom-badge mb-3">WORKING PROCESS</div>
                  <h2 className="display-4 fw-bold mb-4 text-white">Our <span className="text-orange">Strategic Approach</span></h2>
                  <p className="body-lg text-light opacity-75">We follow a rigorous, data-driven cycle to ensure your product is intuitive, validated, and ready for market dominance.</p>
                </Fade>
              </div>
            </div>

            <div className="bento-grid mt-5">
               <Slide direction="up" triggerOnce className="bento-item bento-item-large">
                  <div className="d-flex flex-column h-100 justify-content-center">
                    <i className="fa-solid fa-compass"></i>
                    <h3 className="fw-bold text-white mb-3">Discovery Workshop</h3>
                    <p className="text-light opacity-75 fs-5">We start by diving deep into your business goals, user personas, and market requirements. This phase establishes the roadmap for a user-centered digital experience.</p>
                  </div>
               </Slide>
               <Slide direction="right" triggerOnce className="bento-item">
                    <span className="step-label">01</span>
                    <h4 className="fw-bold text-white">Low-Fi Wireframes</h4>
                    <p className="text-light opacity-75 small">Mapping out skeletal structures and user flows without visual distraction.</p>
               </Slide>
               <Slide direction="up" triggerOnce className="bento-item">
                    <span className="step-label">02</span>
                    <h4 className="fw-bold text-white">Hi-Fi Prototypes</h4>
                    <p className="text-light opacity-75 small">Interactive, clickable models that look and feel like the final product.</p>
               </Slide>
               <Slide direction="left" triggerOnce className="bento-item">
                    <span className="step-label">03</span>
                    <h4 className="fw-bold text-white">User Testing</h4>
                    <p className="text-light opacity-75 small">Gathering real-world feedback to refine and perfect the usability.</p>
               </Slide>
               <Slide direction="up" triggerOnce className="bento-item">
                    <span className="step-label">04</span>
                    <h4 className="fw-bold text-white">Feedback Integration</h4>
                    <p className="text-light opacity-75 small">Rapid iteration based on data to ensure a flawless user experience.</p>
               </Slide>
               <Slide direction="right" triggerOnce className="bento-item">
                    <span className="step-label">05</span>
                    <h4 className="fw-bold text-white">Dev Readiness</h4>
                    <p className="text-light opacity-75 small">Providing developers with crystal-clear specifications and assets.</p>
               </Slide>
            </div>
          </div>
        </section>

        {/* Technologies - Hex Grid */}
        <section className="section_space">
          <div className="container text-center">
            <Fade direction="up" triggerOnce>
              <div className="custom-badge mb-3">DESIGN TOOLS</div>
              <h2 className="display-5 fw-bold mb-5 text-white">Mastering <span className="text-orange">Industry Standards</span></h2>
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
                        <h2 className="display-4 fw-bold mb-4 text-white">Design <span className="text-orange">Deliverables</span></h2>
                        <p className="text-light opacity-75 mb-5 fs-5">We provide comprehensive assets that bridge the gap between imagination and implementation.</p>
                    </Fade>
                </div>
            </div>
            
            <div className="row g-4">
              {[
                { icon: 'fa-diagram-project', title: 'User Flow Diagrams', desc: 'Clear mapping of every possible path a user can take.' },
                { icon: 'fa-pencil-ruler', title: 'Interactive Mockups', desc: 'Clickable experiences to test functionality before coding.' },
                { icon: 'fa-vial', title: 'Usability Reports', desc: 'Data-driven insights from user testing sessions.' },
                { icon: 'fa-cube', title: 'Design Components', desc: 'A modular system of UI elements for fast development.' }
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
                    <h2 className="display-3 fw-bold mb-4 text-white">Validate Your <span className="text-orange">Vision</span></h2>
                    <p className="fs-5 text-light opacity-75 mb-5 mx-auto max-800">
                      Don't leave your user experience to chance. Build a clickable prototype today and see exactly how your users will interact with your brainchild.
                    </p>
                    <a href="/contact" className="btn-premium">
                       Get Your Free Strategy Session <i className="fa-solid fa-arrow-trend-up ms-2"></i>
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
