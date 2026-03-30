import React, { useState } from 'react';
import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';
import Scrollbar from '../components/scrollbar/scrollbar';
import PageTitle from '../components/pagetitle/PageTitle';
import ServiceSectionDark from '../components/ServiceSectionDark/ServiceSectionDark';
import { Fade, Slide, AttentionSeeker, Zoom, Bounce } from "react-awesome-reveal";
import './CMSDevelopmentPage.css';

// Importing all required images
import BannerImage from '../assets/images/cms.jpg';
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

export default function CMSDevelopmentPage() {


  return (
    <div className="cms-premium-page">
      {/* Decorative Blobs */}
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>

      <Header />
      <main className="page_content position-relative z-1">
        <PageTitle 
            pageTitle="CMS Development" 
            pagesub="User-Friendly Content" 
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
                      <div className="custom-badge mb-3">CUSTOM CONTENT SOLUTIONS</div>
                    </AttentionSeeker>
                    <h1 className="fw-bold text-white display-4">
                      Manage Your <span className="text-gradient">Empire with Ease</span>
                    </h1>
                    <p className="fs-5 text-light opacity-75 mb-5">
                      Take full control of your digital presence. We build intuitive, powerful, and secure Content Management Systems that empower you to update, modify, and grow your website without touching a single line of code.
                    </p>
                    <div className="d-flex align-items-center gap-4">
                      <a href="/contact" className="btn-premium">
                        Start Building Today <i className="fa-solid fa-wand-magic-sparkles ms-2"></i>
                      </a>
                    </div>
                  </div>
                </Fade>
              </div>
              <div className="col-lg-6 mt-5 mt-lg-0">
                <Zoom triggerOnce>
                  <div className="position-relative">
                    <div style={{ padding: '15px', background: 'rgba(255,255,255,0.05)', borderRadius: '35px', backdropFilter: 'blur(10px)' }}>
                        <img src={BannerImage} className="img-fluid rounded-4 shadow-lg" alt="CMS Development" style={{ borderRadius: '25px' }} />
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
                  <div className="custom-badge mb-3">SYSTEM ARCHITECTURE</div>
                  <h2 className="display-4 fw-bold mb-4 text-white">Streamlined <span className="text-orange">Efficiency</span></h2>
                  <p className="body-lg text-light opacity-75">Our CMS development process is focused on creating a seamless bridge between complex backend systems and intuitive user interfaces.</p>
                </Fade>
              </div>
            </div>

            <div className="bento-grid mt-5">
               <Slide direction="up" triggerOnce className="bento-item bento-item-large">
                  <div className="d-flex flex-column h-100 justify-content-center">
                    <div className="step-label">STEP 01</div>
                    <h3 className="fw-bold text-white mb-3">Custom Dashboard Control</h3>
                    <p className="text-light opacity-75 fs-5">We engineer bespoke admin panels that are specifically tailored to your business workflow. No clutter, just the features you need to manage your content effortlessly and securely.</p>
                  </div>
               </Slide>
               <Slide direction="right" triggerOnce className="bento-item">
                    <div className="step-label">STEP 02</div>
                    <h4 className="fw-bold text-white">WordPress Mastery</h4>
                    <p className="text-light opacity-75 small">Leveraging the world's most popular CMS with custom theme & plugin development.</p>
               </Slide>
               <Slide direction="up" triggerOnce className="bento-item">
                    <div className="step-label">STEP 03</div>
                    <h4 className="fw-bold text-white">Role Management</h4>
                    <p className="text-light opacity-75 small">Granular control over what your team can see and edit.</p>
               </Slide>
               <Slide direction="left" triggerOnce className="bento-item">
                    <div className="step-label">STEP 04</div>
                    <h4 className="fw-bold text-white">SEO Integrated</h4>
                    <p className="text-light opacity-75 small">Built-in tools to help your content rank higher on search engines automatically.</p>
               </Slide>
               <Slide direction="up" triggerOnce className="bento-item">
                    <div className="step-label">STEP 05</div>
                    <h4 className="fw-bold text-white">Flexible Data</h4>
                    <p className="text-light opacity-75 small">Custom post types and data structures for any content requirement.</p>
               </Slide>
               <Slide direction="right" triggerOnce className="bento-item">
                    <div className="step-label">STEP 06</div>
                    <h4 className="fw-bold text-white">Headless Readiness</h4>
                    <p className="text-light opacity-75 small">Decoupled CMS solutions for future-proof multi-channel publishing.</p>
               </Slide>
            </div>
          </div>
        </section>

        {/* Technologies - Hex Grid */}
        <section className="section_space">
          <div className="container text-center">
            <Fade direction="up" triggerOnce>
              <div className="custom-badge mb-3">TECH ECOSYSTEM</div>
              <h2 className="display-5 fw-bold mb-5 text-white">Optimized <span className="text-orange">CMS Stack</span></h2>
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
                        <div className="custom-badge mb-3">VALUE DELIVERY</div>
                        <h2 className="display-4 fw-bold mb-4 text-white">Total <span className="text-orange">Empowerment</span></h2>
                        <p className="text-light opacity-75 mb-5 fs-5">Our CMS solutions are designed to turn your website into a powerful asset that saves time and maximizes productivity.</p>
                    </Fade>
                </div>
            </div>
            
            <div className="row g-4">
              {[
                { icon: 'fa-hand-pointer', title: 'Zero Coding Needed', desc: 'Manage images, text, and pages with a simple drag-and-drop experience.' },
                { icon: 'fa-user-lock', title: 'Secure Access', desc: 'Secure login and multi-factor authentication for admin safety.' },
                { icon: 'fa-rotate', title: 'Real-Time Updates', desc: 'Publish changes instantly across your entire site with one click.' },
                { icon: 'fa-box-archive', title: 'Universal Storage', desc: 'Centralized media and document library for all your digital assets.' }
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

        {/* Gallery */}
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

        {/* CTA */}
        <section className="section_space">
          <div className="container">
            <AttentionSeeker effect="tada" delay={2000}>
                <div className="cta-box text-center shadow-lg">
                  <Slide direction="up" triggerOnce>
                    <h2 className="display-3 fw-bold mb-4 text-white">Control Your <span className="text-orange">Destiny</span></h2>
                    <p className="fs-5 text-light opacity-75 mb-5 mx-auto max-800">
                      Stop waiting for developers to make every tiny change. Empower your team with a world-class CMS solution from Colorato Global Innovations today.
                    </p>
                    <a href="/contact" className="btn-premium">
                       Get a Free CMS Demo <i className="fa-solid fa-display ms-2"></i>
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
