import React, { useState } from 'react';
import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';
import Scrollbar from '../components/scrollbar/scrollbar';
import PageTitle from '../components/pagetitle/PageTitle';
import ServiceSectionDark from '../components/ServiceSectionDark/ServiceSectionDark';
import { Fade, Slide, AttentionSeeker } from "react-awesome-reveal";
import './EcommerceSolutionsPage.css';

// Importing all required images
import BannerImage from '../assets/images/e-commerce.jpg';
import PHPIcon from '../assets/icons/php.png';
import JSIcon from '../assets/icons/javascript.png';
import MySQLIcon from '../assets/icons/mysql.png';
import SwiftIcon from '../assets/icons/swift.png';
import TypeScriptIcon from '../assets/icons/typescript.png';
import PythonIcon from '../assets/icons/python.png';
import PostgreSQLIcon from '../assets/icons/postgresql.png';
import JavaIcon from '../assets/icons/java.png';
import RubyIcon from '../assets/icons/ruby.png';
import CppIcon from '../assets/icons/cpp.png';
import ReactJsIcon from '../assets/icons/reactjs.png';
import LaravelIcon from '../assets/icons/laravel.png';
import img1 from '../images/hero/it-pic.jpeg';
import img2 from '../images/hero/it4.jpg';
import img3 from '../images/hero/office.png';

export default function EcommerceSolutionsPage() {

  return (
    <div className="ecommerce-premium-page">
      <Header />
      <main className="page_content">
        <PageTitle 
            pageTitle="E-commerce Solutions" 
            pagesub="Tailored Shopping Experiences" 
            pageTop="Services" 
        />

        {/* Hero / Intro Section */}
        <section className="section_space pb-0">
          <div className="container">
            <div className="row align-items-center mb-5">
              <div className="col-lg-6">
                <Fade direction="left" triggerOnce>
                  <div className="hero-content pe-lg-5">
                    <div className="custom-badge mb-3">SCALABLE SOLUTIONS</div>
                    <h1 className="fw-bold text-dark">
                      Elevate Your <span className="text-orange">Online Marketplace</span>
                    </h1>
                    <p className="fs-5 text-muted mb-4">
                      We design and develop custom e-commerce platforms that combine stunning design with high-performance architecture. Our solutions are built to scale, secure, and optimized for maximum conversions.
                    </p>
                    <div className="d-flex align-items-center gap-4">
                      <a href="/contact" className="btn-premium">
                        Start Your Project <i className="fa-solid fa-arrow-right"></i>
                      </a>
                    </div>
                  </div>
                </Fade>
              </div>
              <div className="col-lg-6 mt-5 mt-lg-0">
                <Fade direction="right" triggerOnce>
                  <div className="position-relative">
                    <img src={BannerImage} className="img-fluid rounded-4 shadow-lg" alt="E-commerce Solutions" />
                  </div>
                </Fade>
              </div>
            </div>
          </div>

        </section>

        {/* Working Process Section */}
        <section className="section_space bg-orange-soft">
          <div className="container">
            <div className="row justify-content-center text-center mb-5">
              <div className="col-lg-8">
                <Fade direction="up" triggerOnce>
                  <div className="custom-badge mb-3">WORKING PROCESS</div>
                  <h2 className="display-5 fw-bold mb-4">Our <span className="text-orange">Strategic Approach</span></h2>
                  <p className="body-lg text-muted">A data-driven methodology to launch and grow your online business successfully.</p>
                </Fade>
              </div>
            </div>

            <div className="row g-4 mt-2">
              {[
                { step: '01', title: 'Strategy & Planning', desc: 'Analyzing market trends and defining your target audience for optimal ROI.' },
                { step: '02', title: 'Platform Development', desc: 'Building high-performance stores using modern tech stacks like React, Node, or Laravel.' },
                { step: '03', title: 'Seamless Integration', desc: 'Secure payment gateways, inventory sync, and third-party API connectivity.' },
                { step: '04', title: 'Launch & Optimization', desc: 'Rigorous testing followed by ongoing marketing support and performance tuning.' }
              ].map((item, index) => (
                <div className="col-lg-3 col-md-6" key={index}>
                  <Slide direction="up" delay={index * 100} triggerOnce>
                    <div className="approach-card">
                      <div className="step-num">{item.step}. PHASE</div>
                      <h4 className="fw-bold mb-3">{item.title}</h4>
                      <p className="text-muted small mb-0">{item.desc}</p>
                    </div>
                  </Slide>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technologies Section */}
        <section className="section_space">
          <div className="container text-center">
            <Fade direction="up" triggerOnce>
              <div className="custom-badge mb-3">OUR STACK</div>
              <h2 className="display-5 fw-bold mb-5">Powering Stores with <span className="text-orange">Modern Tech</span></h2>
            </Fade>

            <div className="row g-4 justify-content-center mt-4">
              {[
                { icon: ReactJsIcon, name: 'React Js' },
                { icon: JSIcon, name: 'Node.js' },
                { icon: MySQLIcon, name: 'MySQL' },
                { icon: LaravelIcon, name: 'Laravel' },
                { icon: PythonIcon, name: 'Python' },
                { icon: PostgreSQLIcon, name: 'PostgreSQL' },
                { icon: TypeScriptIcon, name: 'TypeScript' },
                { icon: ReactJsIcon, name: 'Next.js' } // Reusing icon for visual consistency in sample
              ].map((tech, index) => (
                <div className="col-lg-2 col-md-3 col-6" key={index}>
                  <AttentionSeeker effect="pulse" delay={index * 150}>
                    <div className="tech-item">
                      <div className="hex-container">
                        <img src={tech.icon} alt={tech.name} />
                      </div>
                      <p>{tech.name}</p>
                    </div>
                  </AttentionSeeker>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Outcomes Section */}
        <section className="section_space bg-dark-deep">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-5">
                <Fade direction="left" triggerOnce>
                  <div className="custom-badge mb-3">OUTCOMES</div>
                  <h2 className="display-6 fw-bold mb-4 text-white">Why Choose <span className="text-orange">Our Solutions?</span></h2>
                  <p className="text-light opacity-75 mb-5">We deliver measurable results that help Fortune 500 companies and growing startups dominate the digital marketplace.</p>
                  
                  <div className="outcomes-list">
                    {[
                      '99.9% Uptime Guarantee',
                      'Mobile-Fast Performance',
                      'High-Conversion UI/UX',
                      'SEO & Speed Optimized',
                      'Secure Payment Handling',
                      'Real-time Inventory Sync'
                    ].map((point, i) => (
                      <div className="outcome-item" key={i}>
                        <i className="fa-solid fa-circle-check"></i>
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </Fade>
              </div>
              <div className="col-lg-7">
                <Fade direction="right" triggerOnce>
                  <div className="row g-3">
                    <div className="col-6">
                      <img src={img1} className="img-fluid rounded-4 mb-3" alt="Success 1" style={{ height: '300px', objectFit: 'cover', width: '100%' }} />
                      <img src={img3} className="img-fluid rounded-4" alt="Success 2" style={{ height: '200px', objectFit: 'cover', width: '100%' }} />
                    </div>
                    <div className="col-6">
                      <div className="pt-5 mt-4">
                        <img src={img2} className="img-fluid rounded-4" alt="Success 3" style={{ height: '450px', objectFit: 'cover', width: '100%' }} />
                      </div>
                    </div>
                  </div>
                </Fade>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="section_space bg-dark-blue">
          <div className="container">
            <div className="cta-box text-center shadow-lg" style={{ background: '#020617', border: '1px solid rgba(249, 115, 22, 0.2)' }}>
              <Slide direction="up" triggerOnce>
                <h2 className="display-4 fw-bold mb-4 text-white">Ready to Launch Your <span className="text-orange">E-com Empire?</span></h2>
                <p className="fs-5 text-light opacity-75 mb-5 mx-auto max-800">
                  Join hundreds of successful businesses who have transformed their online presence with our premium strategies. Let’s build something extraordinary together.
                </p>
                <a href="/contact" className="btn-premium">
                   Get Dedicated Consultation <i className="fa-solid fa-rocket ms-2"></i>
                </a>
              </Slide>
            </div>
          </div>
        </section>

        <ServiceSectionDark />
      </main>
      <Footer />
      <Scrollbar />
    </div>
  );
}
