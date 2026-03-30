import React, { useState } from 'react';
import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';
import Scrollbar from '../components/scrollbar/scrollbar';
import PageTitle from '../components/pagetitle/PageTitle';
import ServiceSectionDark from '../components/ServiceSectionDark/ServiceSectionDark';
import { Fade, Slide, AttentionSeeker, Zoom, Bounce } from "react-awesome-reveal";
import './DynamicWebsiteDevelopmentPage.css';

// Importing all required images
import BannerImage from '../assets/images/web-development.jpg';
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

export default function DynamicWebsiteDevelopmentPage() {


  return (
    <div className="dynamic-web-premium-page">
      {/* Decorative Blobs */}
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>

      <Header />
      <main className="page_content position-relative z-1">
        <PageTitle 
            pageTitle="Dynamic Website Development" 
            pagesub="Premium Engineering" 
            pageTop="Solutions" 
        />

        {/* Hero Section */}
        <section className="section_space pb-0">
          <div className="container">
            <div className="row align-items-center mb-5">
              <div className="col-lg-6">
                <Fade direction="left" triggerOnce>
                  <div className="hero-content pe-lg-5">
                    <AttentionSeeker effect="pulse" triggerOnce>
                      <div className="custom-badge mb-3">ELITE WEB ARCHITECTURE</div>
                    </AttentionSeeker>
                    <h1 className="fw-bold text-white display-4">
                      Transform Your <span className="text-gradient">Digital Identity</span>
                    </h1>
                    <p className="fs-5 text-light opacity-75 mb-5">
                      We don't just build websites; we engineer high-speed, scalable, and interactive digital ecosystems. Seamlessly blending art and technology to deliver experiences that leave a lasting impression.
                    </p>
                    <div className="d-flex align-items-center gap-4">
                      <a href="/contact" className="btn-premium">
                        Launch Your Project <i className="fa-solid fa-rocket ms-2"></i>
                      </a>
                    </div>
                  </div>
                </Fade>
              </div>
              <div className="col-lg-6 mt-5 mt-lg-0">
                <Zoom triggerOnce>
                  <div className="position-relative">
                    <div style={{ padding: '15px', background: 'rgba(255,255,255,0.05)', borderRadius: '35px', backdropFilter: 'blur(10px)' }}>
                        <img src={BannerImage} className="img-fluid rounded-4 shadow-lg" alt="Dynamic Web Development" style={{ borderRadius: '25px' }} />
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
                  <div className="custom-badge mb-3">OUR CORE PROCESS</div>
                  <h2 className="display-4 fw-bold mb-4 text-white">Engineering <span className="text-orange">Excellence</span></h2>
                  <p className="body-lg text-light opacity-75">A sophisticated journey from concept to deployment, ensuring every pixel and line of code is optimized for success.</p>
                </Fade>
              </div>
            </div>

            <div className="bento-grid mt-5">
               <Slide direction="up" triggerOnce className="bento-item bento-item-large">
                  <div className="d-flex flex-column h-100 justify-content-center">
                    <div className="step-label">STEP 01</div>
                    <h3 className="fw-bold text-white mb-3">Intelligent Architecture</h3>
                    <p className="text-light opacity-75 fs-5">We build the backbone of your digital presence using secure, scalable architectures that support enterprise-level traffic and complex functional requirements.</p>
                  </div>
               </Slide>
               <Slide direction="right" triggerOnce className="bento-item">
                    <div className="step-label">STEP 02</div>
                    <h4 className="fw-bold text-white">Dynamic UI/UX</h4>
                    <p className="text-light opacity-75 small">Immersive interfaces that react to user behavior and drive engagement.</p>
               </Slide>
               <Slide direction="up" triggerOnce className="bento-item">
                    <div className="step-label">STEP 03</div>
                    <h4 className="fw-bold text-white">High Security</h4>
                    <p className="text-light opacity-75 small">Military-grade protection for your data and user privacy.</p>
               </Slide>
               <Slide direction="left" triggerOnce className="bento-item">
                    <div className="step-label">STEP 04</div>
                    <h4 className="fw-bold text-white">Extreme Speed</h4>
                    <p className="text-light opacity-75 small">Optimized performance for sub-second load times.</p>
               </Slide>
               <Slide direction="up" triggerOnce className="bento-item">
                    <div className="step-label">STEP 05</div>
                    <h4 className="fw-bold text-white">API Integration</h4>
                    <p className="text-light opacity-75 small">Seamless connectivity with any third-party service or tool.</p>
               </Slide>
               <Slide direction="right" triggerOnce className="bento-item">
                    <div className="step-label">STEP 06</div>
                    <h4 className="fw-bold text-white">Cloud Scaling</h4>
                    <p className="text-light opacity-75 small">Websites that grow with your business requirements.</p>
               </Slide>
            </div>
          </div>
        </section>

        {/* Technologies - Hex Grid */}
        <section className="section_space">
          <div className="container text-center">
            <Fade direction="up" triggerOnce>
              <div className="custom-badge mb-3">ELITE STACK</div>
              <h2 className="display-5 fw-bold mb-5 text-white">Mastering <span className="text-orange">Cutting-Edge Tech</span></h2>
            </Fade>

            <div className="row g-4 justify-content-center mt-4">
              {[
                { icon: ReactJsIcon, name: 'React Js' },
                { icon: JSIcon, name: 'JavaScript' },
                { icon: MySQLIcon, name: 'MySQL' },
                { icon: LaravelIcon, name: 'Laravel' },
                { icon: PythonIcon, name: 'Python' },
                { icon: PostgreSQLIcon, name: 'PostgreSQL' },
                { icon: TypeScriptIcon, name: 'TypeScript' },
                { icon: PHPIcon, name: 'PHP' }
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
                        <h2 className="display-4 fw-bold mb-4 text-white">The Impact of <span className="text-orange">Excellence</span></h2>
                        <p className="text-light opacity-75 mb-5 fs-5">We deliver more than just a website; we deliver a competitive advantage that scales your business and dominates your industry.</p>
                    </Fade>
                </div>
            </div>
            
            <div className="row g-4">
              {[
                { icon: 'fa-rocket', title: 'Vapor-Fast Performance', desc: 'Core Web Vitals optimized for search engine dominance.' },
                { icon: 'fa-lock', title: 'Hardened Security', desc: 'Advanced encryption and protection against cyber threats.' },
                { icon: 'fa-chart-line', title: 'Conversion Focus', desc: 'UI/UX designed specifically to turn visitors into loyal customers.' },
                { icon: 'fa-mobile-screen', title: 'Perfectly Responsive', desc: 'Flawless experience on every device, from mobile to ultra-wide.' }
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
            <AttentionSeeker effect="shake" delay={2000}>
                <div className="cta-box text-center shadow-lg">
                  <Slide direction="up" triggerOnce>
                    <h2 className="display-3 fw-bold mb-4 text-white">Elevate Your <span className="text-orange">Legacy</span></h2>
                    <p className="fs-5 text-light opacity-75 mb-5 mx-auto max-800">
                      Top-tier brands choose Colorato Global Innovations for a reason. Join the ranks of the elite and build a digital presence that actually moves the needle.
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
