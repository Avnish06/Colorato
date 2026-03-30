import React, { useState } from 'react';
import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';
import Scrollbar from '../components/scrollbar/scrollbar';
import PageTitle from '../components/pagetitle/PageTitle';
import ServiceSectionDark from '../components/ServiceSectionDark/ServiceSectionDark';
import { Fade, Slide, AttentionSeeker, Zoom, Bounce } from "react-awesome-reveal";
import './ServicePagePremium.css';

// Importing all required images
import BannerImage from '../assets/images/ios-development.jpg';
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

export default function AndroidIosDevelopmentPage() {


  return (
    <div className="service-premium-page">
      {/* Decorative Blobs */}
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>

      <Header />
      <main className="page_content position-relative z-1">
        <PageTitle 
            pageTitle="Mobile App Dev" 
            pagesub="Native Excellence" 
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
                      <div className="custom-badge mb-3">NATIVE & PERFORMANCE</div>
                    </AttentionSeeker>
                    <h1 className="fw-bold text-white display-4">
                      Build Apps That <span className="text-gradient">Users Love</span>
                    </h1>
                    <p className="fs-5 text-light opacity-75 mb-5">
                      We create high-performance native Android and iOS applications that feel natural and fast. Our mobile experts leverage the latest technologies to deliver seamless, feature-rich experiences for your global audience.
                    </p>
                    <div className="d-flex align-items-center gap-4">
                      <a href="/contact" className="btn-premium">
                        Start Your App Journey <i className="fa-solid fa-mobile-screen-button ms-2"></i>
                      </a>
                    </div>
                  </div>
                </Fade>
              </div>
              <div className="col-lg-6 mt-5 mt-lg-0">
                <Zoom triggerOnce>
                  <div className="position-relative">
                    <div style={{ padding: '15px', background: 'rgba(255,255,255,0.05)', borderRadius: '35px', backdropFilter: 'blur(10px)' }}>
                        <img src={BannerImage} className="img-fluid rounded-4 shadow-lg" alt="Android & iOS Dev" style={{ borderRadius: '25px' }} />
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
                  <div className="custom-badge mb-3">ENGINEERING WORKFLOW</div>
                  <h2 className="display-4 fw-bold mb-4 text-white">Our <span className="text-orange">Lifecycle approach</span></h2>
                  <p className="body-lg text-light opacity-75">We handle everything from initial wireframing to final store deployment and ongoing support.</p>
                </Fade>
              </div>
            </div>

            <div className="bento-grid mt-5">
               <Slide direction="up" triggerOnce className="bento-item bento-item-large">
                  <div className="d-flex flex-column h-100 justify-content-center">
                    <div className="bento-icon-box">
                        <i className="fa-solid fa-code"></i>
                    </div>
                    <h3 className="fw-bold text-white mb-3">App Development</h3>
                    <p className="text-light opacity-75 fs-5">Our senior engineers write clean, scalable code using modern frameworks to ensure your app is robust, performant, and ready for future growth.</p>
                  </div>
               </Slide>
               <Slide direction="right" triggerOnce className="bento-item">
                    <div className="bento-icon-box">
                        <i className="fa-solid fa-pen-ruler"></i>
                    </div>
                    <h4 className="fw-bold text-white">Planning</h4>
                    <p className="text-light opacity-75 small">Establishing the technical architecture and user journeys.</p>
               </Slide>
               <Slide direction="up" triggerOnce className="bento-item">
                    <div className="bento-icon-box">
                        <i className="fa-solid fa-wand-magic-sparkles"></i>
                    </div>
                    <h4 className="fw-bold text-white">UI/UX Design</h4>
                    <p className="text-light opacity-75 small">Crafting intuitive and visually stunning mobile interfaces.</p>
               </Slide>
               <Slide direction="left" triggerOnce className="bento-item">
                    <div className="bento-icon-box">
                        <i className="fa-solid fa-vial-circle-check"></i>
                    </div>
                    <h4 className="fw-bold text-white">Testing</h4>
                    <p className="text-light opacity-75 small">Rigorous QA cycles across hundreds of real devices.</p>
               </Slide>
               <Slide direction="up" triggerOnce className="bento-item">
                    <div className="bento-icon-box">
                        <i className="fa-solid fa-cloud-arrow-up"></i>
                    </div>
                    <h4 className="fw-bold text-white">Deployment</h4>
                    <p className="text-light opacity-75 small">Managing the complex submission process to App & Play stores.</p>
               </Slide>
               <Slide direction="right" triggerOnce className="bento-item">
                    <div className="bento-icon-box">
                        <i className="fa-solid fa-headset"></i>
                    </div>
                    <h4 className="fw-bold text-white">Support</h4>
                    <p className="text-light opacity-75 small">Ongoing maintenance and version updates for OS consistency.</p>
               </Slide>
            </div>
          </div>
        </section>

        {/* Technologies - Hex Grid */}
        <section className="section_space">
          <div className="container text-center">
            <Fade direction="up" triggerOnce>
              <div className="custom-badge mb-3">MOBILE STACK</div>
              <h2 className="display-5 fw-bold mb-5 text-white">Native & <span className="text-orange">Cross-Platform</span></h2>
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
                        <h2 className="display-4 fw-bold mb-4 text-white">App Store <span className="text-orange">Dominance</span></h2>
                        <p className="text-light opacity-75 mb-5 fs-5">We deliver fully functional, scalable apps that stand out in the crowded marketplace.</p>
                    </Fade>
                </div>
            </div>
            
            <div className="row g-4">
              {[
                { icon: 'fa-android', title: 'Android Native', desc: 'Optimized apps built with Kotlin & Java for the Google ecosystem.' },
                { icon: 'fa-apple', title: 'iOS Excellence', desc: 'Sleek, secure, and fast apps built with Swift for Apple devices.' },
                { icon: 'fa-layer-group', title: 'Cross-Platform', desc: 'Efficient Flutter & React Native apps with a single codebase.' },
                { icon: 'fa-cloud-bolt', title: 'API & Backend', desc: 'Powerful server-side logic and real-time data integrations.' }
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
                    <h2 className="display-3 fw-bold mb-4 text-white">Your App <span className="text-orange">Unleashed</span></h2>
                    <p className="fs-5 text-light opacity-75 mb-5 mx-auto max-800">
                      Ready to dominate the mobile landscape? Let's build something extraordinary together.
                    </p>
                    <a href="/contact" className="btn-premium">
                       Launch Your Mobile App <i className="fa-solid fa-rocket ms-2"></i>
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
