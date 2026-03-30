import React, { useState } from 'react';
import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';
import Scrollbar from '../components/scrollbar/scrollbar';
import PageTitle from '../components/pagetitle/PageTitle';
import ServiceSectionDark from '../components/ServiceSectionDark/ServiceSectionDark';
import { Fade, Slide, AttentionSeeker, Zoom, Bounce } from "react-awesome-reveal";
import './ServicePagePremium.css';

// Importing all required images
import BannerImage from '../assets/images/app-ui-ux.jpg';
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

export default function AppUIUXPrototypingPage() {


  return (
    <div className="service-premium-page">
      {/* Decorative Blobs */}
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>

      <Header />
      <main className="page_content position-relative z-1">
        <PageTitle 
            pageTitle="App Prototyping" 
            pagesub="Interactive Visuals" 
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
                      <div className="custom-badge mb-3">RAPID PROTOTYPING</div>
                    </AttentionSeeker>
                    <h1 className="fw-bold text-white display-4">
                      Feel Your App <span className="text-gradient">Before It's Built</span>
                    </h1>
                    <p className="fs-5 text-light opacity-75 mb-5">
                      Don't wait for months of development to see your idea in action. Our high-fidelity prototyping service delivers a clickable, interactive model that allows you to test user flows and gain stakeholder buy-in early.
                    </p>
                    <div className="d-flex align-items-center gap-4">
                      <a href="/contact" className="btn-premium">
                        Prototype Your App <i className="fa-solid fa-mobile-screen ms-2"></i>
                      </a>
                    </div>
                  </div>
                </Fade>
              </div>
              <div className="col-lg-6 mt-5 mt-lg-0">
                <Zoom triggerOnce>
                  <div className="position-relative">
                    <div style={{ padding: '15px', background: 'rgba(255,255,255,0.05)', borderRadius: '35px', backdropFilter: 'blur(10px)' }}>
                        <img src={BannerImage} className="img-fluid rounded-4 shadow-lg" alt="App Prototyping" style={{ borderRadius: '25px' }} />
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
                  <div className="custom-badge mb-3">INTERACTIVE WORKFLOW</div>
                  <h2 className="display-4 fw-bold mb-4 text-white">Visualizing <span className="text-orange">The Future</span></h2>
                  <p className="body-lg text-light opacity-75">We move from abstract concepts to tangible experiences through a rapid, feedback-driven process.</p>
                </Fade>
              </div>
            </div>

            <div className="bento-grid mt-5">
               <Slide direction="up" triggerOnce className="bento-item bento-item-large">
                  <div className="d-flex flex-column h-100 justify-content-center">
                    <i className="fa-solid fa-bullseye"></i>
                    <h3 className="fw-bold text-white mb-3">Goal Setting</h3>
                    <p className="text-light opacity-75 fs-5">We define the critical path for your app—which features to prototype first to prove value and validate key assumptions with your target audience.</p>
                  </div>
               </Slide>
               <Slide direction="right" triggerOnce className="bento-item">
                    <i className="fa-solid fa-shuffle"></i>
                    <h4 className="fw-bold text-white">User Flows</h4>
                    <p className="text-light opacity-75 small">Mapping every interactive touchpoint and navigation state.</p>
               </Slide>
               <Slide direction="up" triggerOnce className="bento-item">
                    <i className="fa-solid fa-i-cursor"></i>
                    <h4 className="fw-bold text-white">Sketching</h4>
                    <p className="text-light opacity-75 small">Rapid low-fidelity screen layouts to establish hierarchy.</p>
               </Slide>
               <Slide direction="left" triggerOnce className="bento-item">
                    <i className="fa-solid fa-hand-pointer"></i>
                    <h4 className="fw-bold text-white">Interactive Mockups</h4>
                    <p className="text-light opacity-75 small">Connecting screens to build a realistic user experience.</p>
               </Slide>
               <Slide direction="up" triggerOnce className="bento-item">
                    <i className="fa-solid fa-eye"></i>
                    <h4 className="fw-bold text-white">Visual Testing</h4>
                    <p className="text-light opacity-75 small">Validating the look and feel against brand guidelines.</p>
               </Slide>
               <Slide direction="right" triggerOnce className="bento-item">
                    <i className="fa-solid fa-vial-circle-check"></i>
                    <h4 className="fw-bold text-white">User Feedback</h4>
                    <p className="text-light opacity-75 small">Observing real users interacting with the prototype.</p>
               </Slide>
            </div>
          </div>
        </section>

        {/* Technologies - Hex Grid */}
        <section className="section_space">
          <div className="container text-center">
            <Fade direction="up" triggerOnce>
              <div className="custom-badge mb-3">PROTOTYPING TOOLS</div>
              <h2 className="display-5 fw-bold mb-5 text-white">Advanced <span className="text-orange">Tech Stack</span></h2>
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
                        <h2 className="display-4 fw-bold mb-4 text-white">Tangible <span className="text-orange">Results</span></h2>
                        <p className="text-light opacity-75 mb-5 fs-5">We provide you with clear, interactive blueprints that eliminate ambiguity and accelerate your growth.</p>
                    </Fade>
                </div>
            </div>
            
            <div className="row g-4">
              {[
                { icon: 'fa-window-restore', title: 'Clickable Flows', desc: 'Seamlessly navigate from screen to screen like a finished app.' },
                { icon: 'fa-file-lines', title: 'UX Specs', desc: 'Detailed documentation of animations and interactions.' },
                { icon: 'fa-users-viewfinder', title: 'Testing Data', desc: 'Actionable insights gathered from user prototype testing.' },
                { icon: 'fa-handshake', title: 'Stakeholder Pitch', desc: 'A stunning visual asset to secure funding or internal buy-in.' }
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
                    <h2 className="display-3 fw-bold mb-4 text-white">From Idea to <span className="text-orange">Interaction</span></h2>
                    <p className="fs-5 text-light opacity-75 mb-5 mx-auto max-800">
                      Why wait for development? Build a prototype today and start getting real feedback tomorrow.
                    </p>
                    <a href="/contact" className="btn-premium">
                       Build Your Prototype <i className="fa-solid fa-bolt ms-2"></i>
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
