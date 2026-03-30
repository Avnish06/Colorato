import React, { useState } from 'react';
import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';
import Scrollbar from '../components/scrollbar/scrollbar';
import PageTitle from '../components/pagetitle/PageTitle';
import ServiceSectionDark from '../components/ServiceSectionDark/ServiceSectionDark';
import { Fade, Slide, AttentionSeeker, Zoom, Bounce } from "react-awesome-reveal";
import './ServicePagePremium.css';

// Importing all required images
import BannerImage from '../assets/images/ig.jpg';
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

export default function InstagramMarketing() {


  return (
    <div className="service-premium-page">
      {/* Decorative Blobs */}
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>

      <Header />
      <main className="page_content position-relative z-1">
        <PageTitle 
            pageTitle="Instagram Marketing" 
            pagesub="Visual Influence" 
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
                      <div className="custom-badge mb-3">AESTHETIC BRANDING</div>
                    </AttentionSeeker>
                    <h1 className="fw-bold text-white display-4">
                      Elevate Your <span className="text-gradient">Visual Story</span>
                    </h1>
                    <p className="fs-5 text-light opacity-75 mb-5">
                      Instagram is where brands become lifestyles. We craft stunning visual narratives and high-performance Reels strategies that turn passive scrollers into loyal brand advocates, leveraging the platform's unique aesthetic power to drive massive engagement.
                    </p>
                    <div className="d-flex align-items-center gap-4">
                      <a href="/contact" className="btn-premium">
                        Go Viral <i className="fa-brands fa-instagram ms-2"></i>
                      </a>
                    </div>
                  </div>
                </Fade>
              </div>
              <div className="col-lg-6 mt-5 mt-lg-0">
                <Zoom triggerOnce>
                  <div className="position-relative">
                    <div style={{ padding: '15px', background: 'rgba(255,255,255,0.05)', borderRadius: '35px', backdropFilter: 'blur(10px)' }}>
                        <img src={BannerImage} className="img-fluid rounded-4 shadow-lg" alt="Instagram Marketing" style={{ borderRadius: '25px' }} />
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
                  <div className="custom-badge mb-3">CREATIVE ENGINE</div>
                  <h2 className="display-4 fw-bold mb-4 text-white">Visual <span className="text-orange">Strategy</span></h2>
                  <p className="body-lg text-light opacity-75">We combine high-end production with data-backed trends to dominate the IG explore page.</p>
                </Fade>
              </div>
            </div>

            <div className="bento-grid mt-5">
               <Slide direction="up" triggerOnce className="bento-item bento-item-large">
                  <div className="d-flex flex-column h-100 justify-content-center">
                    <div className="step-label">STEP 01</div>
                    <h3 className="fw-bold text-white mb-3">Reels & Short-Form Mastery</h3>
                    <p className="text-light opacity-75 fs-5">In the age of visual attention, Reels are the ultimate growth hacking tool. We produce high-quality, high-retention vertical video content that perfectly aligns with current algorithms and your brand identity.</p>
                  </div>
               </Slide>
               <Slide direction="right" triggerOnce className="bento-item">
                    <div className="step-label">STEP 02</div>
                    <h4 className="fw-bold text-white">Grid Design</h4>
                    <p className="text-light opacity-75 small">Creating a cohesive and premium brand aesthetic on your profile.</p>
               </Slide>
               <Slide direction="up" triggerOnce className="bento-item">
                    <div className="step-label">STEP 03</div>
                    <h4 className="fw-bold text-white">Reach Ads</h4>
                    <p className="text-light opacity-75 small">Targeted sponsored content that finds your ideal followers.</p>
               </Slide>
               <Slide direction="left" triggerOnce className="bento-item">
                    <div className="step-label">STEP 04</div>
                    <h4 className="fw-bold text-white">Engagement</h4>
                    <p className="text-light opacity-75 small">Active community management to boost trust and loyalty.</p>
               </Slide>
               <Slide direction="up" triggerOnce className="bento-item">
                    <div className="step-label">STEP 05</div>
                    <h4 className="fw-bold text-white">Influencers</h4>
                    <p className="text-light opacity-75 small">Strategic partnerships that lend authority to your brand.</p>
               </Slide>
               <Slide direction="right" triggerOnce className="bento-item">
                    <div className="step-label">STEP 06</div>
                    <h4 className="fw-bold text-white">Analytics</h4>
                    <p className="text-light opacity-75 small">In-depth tracking of follower growth and conversion rates.</p>
               </Slide>
            </div>
          </div>
        </section>

        {/* Technologies - Hex Grid */}
        <section className="section_space">
          <div className="container text-center">
            <Fade direction="up" triggerOnce>
              <div className="custom-badge mb-3">PRODUCTION TOOLS</div>
              <h2 className="display-5 fw-bold mb-5 text-white">Crafting <span className="text-orange">Excellence</span></h2>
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
                        <h2 className="display-4 fw-bold mb-4 text-white">The <span className="text-orange">Instagram Effect</span></h2>
                        <p className="text-light opacity-75 mb-5 fs-5">We transform your profile into a high-converting digital storefront that wins hearts and wallets.</p>
                    </Fade>
                </div>
            </div>
            
            <div className="row g-4">
              {[
                { icon: 'fa-users', title: 'Loyal Community', desc: 'Building a dedicated following that advocates for your brand.' },
                { icon: 'fa-gem', title: 'Premium Image', desc: 'Positioning your brand as a high-end authority in your niche.' },
                { icon: 'fa-cart-shopping', title: 'Direct Sales', desc: 'Leveraging Instagram Shopping and CTAs for immediate ROI.' },
                { icon: 'fa-earth-americas', title: 'Global Reach', desc: 'Expanding your brand presence across international markets.' }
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
                    <h2 className="display-3 fw-bold mb-4 text-white">Own The <span className="text-orange">Conversation</span></h2>
                    <p className="fs-5 text-light opacity-75 mb-5 mx-auto max-800">
                      Why be a follower when you can be an icon? Let's create an Instagram presence that defines your industry.
                    </p>
                    <a href="/contact" className="btn-premium">
                       Start Your Visual Journey <i className="fa-solid fa-wand-magic-sparkles ms-2"></i>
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
