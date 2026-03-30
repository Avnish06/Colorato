import React, { useState } from 'react';
import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';
import Scrollbar from '../components/scrollbar/scrollbar';
import PageTitle from '../components/pagetitle/PageTitle';
import ServiceSectionDark from '../components/ServiceSectionDark/ServiceSectionDark';
import { Fade, Slide, AttentionSeeker, Zoom, Bounce } from "react-awesome-reveal";
import './ServicePagePremium.css';

// Importing all required images
import BannerImage from '../assets/images/seo-pic.jpg';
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

export default function OnOffPageSEO() {


  return (
    <div className="service-premium-page">
      {/* Decorative Blobs */}
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>

      <Header />
      <main className="page_content position-relative z-1">
        <PageTitle 
            pageTitle="On/Off-Page SEO" 
            pagesub="Search Dominance" 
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
                      <div className="custom-badge mb-3">ORGANIC GROWTH ENGINE</div>
                    </AttentionSeeker>
                    <h1 className="fw-bold text-white display-4">
                      Rank Higher with <span className="text-gradient">Total SEO Mastery</span>
                    </h1>
                    <p className="fs-5 text-light opacity-75 mb-5">
                      Visibility is the currency of the digital age. Our comprehensive On-Page and Off-Page SEO strategies ensure your website isn't just a destination, but a discoverable authority that dominates search engine results pages.
                    </p>
                    <div className="d-flex align-items-center gap-4">
                      <a href="/contact" className="btn-premium">
                        Audit My Website <i className="fa-solid fa-magnifying-glass ms-2"></i>
                      </a>
                    </div>
                  </div>
                </Fade>
              </div>
              <div className="col-lg-6 mt-5 mt-lg-0">
                <Zoom triggerOnce>
                  <div className="position-relative">
                    <div style={{ padding: '15px', background: 'rgba(255,255,255,0.05)', borderRadius: '35px', backdropFilter: 'blur(10px)' }}>
                        <img src={BannerImage} className="img-fluid rounded-4 shadow-lg" alt="On/Off-Page SEO" style={{ borderRadius: '25px' }} />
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
                  <div className="custom-badge mb-3">SEO WORKFLOW</div>
                  <h2 className="display-4 fw-bold mb-4 text-white">Full Spectrum <span className="text-orange">Optimization</span></h2>
                  <p className="body-lg text-light opacity-75">We tackle search ranking from every angle—from technical site health to high-authority relationship building.</p>
                </Fade>
              </div>
            </div>

            <div className="bento-grid mt-5">
               <Slide direction="up" triggerOnce className="bento-item bento-item-large">
                  <div className="d-flex flex-column h-100 justify-content-center">
                    <i className="fa-solid fa-diagram-project"></i>
                    <h3 className="fw-bold text-white mb-3">Holistic Authority Building</h3>
                    <p className="text-light opacity-75 fs-5">We merge technical precision with creative outreach. By optimizing your site's internal structure and securing quality external endorsements, we create a flywheel of organic growth that compounds over time.</p>
                  </div>
               </Slide>
               <Slide direction="right" triggerOnce className="bento-item">
                    <i className="fa-solid fa-code"></i>
                    <h4 className="fw-bold text-white">Technical SEO</h4>
                    <p className="text-light opacity-75 small">Ensuring crawlers can index your site flawlessly and fast.</p>
               </Slide>
               <Slide direction="up" triggerOnce className="bento-item">
                    <i className="fa-solid fa-file-invoice"></i>
                    <h4 className="fw-bold text-white">Content Quality</h4>
                    <p className="text-light opacity-75 small">Crafting value-driven articles that satisfy search intent.</p>
               </Slide>
               <Slide direction="left" triggerOnce className="bento-item">
                    <i className="fa-solid fa-link"></i>
                    <h4 className="fw-bold text-white">Link Building</h4>
                    <p className="text-light opacity-75 small">Securing high-authority backlinks from reputable sources.</p>
               </Slide>
               <Slide direction="up" triggerOnce className="bento-item">
                    <i className="fa-solid fa-map-location-dot"></i>
                    <h4 className="fw-bold text-white">Local SEO</h4>
                    <p className="text-light opacity-75 small">Dominating "near me" searches in your specific service area.</p>
               </Slide>
               <Slide direction="right" triggerOnce className="bento-item">
                    <i className="fa-solid fa-chart-line"></i>
                    <h4 className="fw-bold text-white">Rank Tracking</h4>
                    <p className="text-light opacity-75 small">Real-time monitoring of your position for target keywords.</p>
               </Slide>
            </div>
          </div>
        </section>

        {/* Technologies - Hex Grid */}
        <section className="section_space">
          <div className="container text-center">
            <Fade direction="up" triggerOnce>
              <div className="custom-badge mb-3">SEO TECH STACK</div>
              <h2 className="display-5 fw-bold mb-5 text-white">Tools We Use for <span className="text-orange">Insights</span></h2>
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
                        <h2 className="display-4 fw-bold mb-4 text-white">Dominating The <span className="text-orange">SERPs</span></h2>
                        <p className="text-light opacity-75 mb-5 fs-5">We transform your website into a search-friendly powerhouse that earns traffic sustainably.</p>
                    </Fade>
                </div>
            </div>
            
            <div className="row g-4">
              {[
                { icon: 'fa-arrow-up-right-dots', title: 'Traffic Surge', desc: 'Exponential growth in organic sessions and page views.' },
                { icon: 'fa-award', title: 'Authority Score', desc: 'Improving your domain trust and industry positioning.' },
                { icon: 'fa-users-gear', title: 'Better Leads', desc: 'Attracting users who are actively searching for your solutions.' },
                { icon: 'fa-shield-halved', title: 'Core Vitals', desc: 'A technically sound site that Google loves to promote.' }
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
                    <h2 className="display-3 fw-bold mb-4 text-white">Claim Your <span className="text-orange">Visibility</span></h2>
                    <p className="fs-5 text-light opacity-75 mb-5 mx-auto max-800">
                      Why stay on page two where no one looks? Let's take your brand to the top and stay there.
                    </p>
                    <a href="/contact" className="btn-premium">
                       Get Your Free SEO Audit <i className="fa-solid fa-list-check ms-2"></i>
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
