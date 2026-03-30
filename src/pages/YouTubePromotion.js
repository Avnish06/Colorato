import React, { useState } from 'react';
import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';
import Scrollbar from '../components/scrollbar/scrollbar';
import PageTitle from '../components/pagetitle/PageTitle';
import ServiceSectionDark from '../components/ServiceSectionDark/ServiceSectionDark';
import { Fade, Slide, AttentionSeeker, Zoom, Bounce } from "react-awesome-reveal";
import './ServicePagePremium.css';

// Importing all required images
import BannerImage from '../assets/images/yt.jpg';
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

export default function YouTubePromotion() {


  return (
    <div className="service-premium-page">
      {/* Decorative Blobs */}
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>

      <Header />
      <main className="page_content position-relative z-1">
        <PageTitle 
            pageTitle="YouTube Promotion" 
            pagesub="Video Dominance" 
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
                      <div className="custom-badge mb-3">VIDEO CONTENT AUTHORITY</div>
                    </AttentionSeeker>
                    <h1 className="fw-bold text-white display-4">
                      Supercharge Your <span className="text-gradient">Video Presence</span>
                    </h1>
                    <p className="fs-5 text-light opacity-75 mb-5">
                      YouTube is the world's second-largest search engine. We help you dominate the platform through strategic video SEO, high-retention content blueprints, and precision-targeted ad campaigns that turn viewers into lifelong subscribers and customers.
                    </p>
                    <div className="d-flex align-items-center gap-4">
                      <a href="/contact" className="btn-premium">
                        Grow Your Channel <i className="fa-brands fa-youtube ms-2"></i>
                      </a>
                    </div>
                  </div>
                </Fade>
              </div>
              <div className="col-lg-6 mt-5 mt-lg-0">
                <Zoom triggerOnce>
                  <div className="position-relative">
                    <div style={{ padding: '15px', background: 'rgba(255,255,255,0.05)', borderRadius: '35px', backdropFilter: 'blur(10px)' }}>
                        <img src={BannerImage} className="img-fluid rounded-4 shadow-lg" alt="YouTube Promotion" style={{ borderRadius: '25px' }} />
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
                  <div className="custom-badge mb-3">GROWTH BLUEPRINT</div>
                  <h2 className="display-4 fw-bold mb-4 text-white">Algorithm <span className="text-orange">Excellence</span></h2>
                  <p className="body-lg text-light opacity-75">We reverse-engineer YouTube's discovery systems to ensure your videos get the eyeballs they deserve.</p>
                </Fade>
              </div>
            </div>

            <div className="bento-grid mt-5">
               <Slide direction="up" triggerOnce className="bento-item bento-item-large">
                  <div className="d-flex flex-column h-100 justify-content-center">
                    <i className="fa-solid fa-clapperboard"></i>
                    <h3 className="fw-bold text-white mb-3">Advanced Video SEO</h3>
                    <p className="text-light opacity-75 fs-5">SEO on YouTube is about more than just keywords. We optimize your video metadata, transcripts, and end-screen strategies to maximize "Watch Time" and "Click-Through Rate"—the two metrics Google values most for organic promotion.</p>
                  </div>
               </Slide>
               <Slide direction="right" triggerOnce className="bento-item">
                    <i className="fa-solid fa-image"></i>
                    <h4 className="fw-bold text-white">Thumbnail Design</h4>
                    <p className="text-light opacity-75 small">High-CTR thumbnails that demand a click in a crowded feed.</p>
               </Slide>
               <Slide direction="up" triggerOnce className="bento-item">
                    <i className="fa-solid fa-bullhorn"></i>
                    <h4 className="fw-bold text-white">Ad Placement</h4>
                    <p className="text-light opacity-75 small">Strategic TrueView and Bumper ads that reach your ideal buyer.</p>
               </Slide>
               <Slide direction="left" triggerOnce className="bento-item">
                    <i className="fa-solid fa-comment-dots"></i>
                    <h4 className="fw-bold text-white">Engagement</h4>
                    <p className="text-light opacity-75 small">Building a community through comments and community posts.</p>
               </Slide>
               <Slide direction="up" triggerOnce className="bento-item">
                    <i className="fa-solid fa-handshake-angle"></i>
                    <h4 className="fw-bold text-white">Collaborations</h4>
                    <p className="text-light opacity-75 small">Cross-promotion with established creators in your industry.</p>
               </Slide>
               <Slide direction="right" triggerOnce className="bento-item">
                    <i className="fa-solid fa-chart-line"></i>
                    <h4 className="fw-bold text-white">Analytics</h4>
                    <p className="text-light opacity-75 small">Tracking retention curves to improve content performance.</p>
               </Slide>
            </div>
          </div>
        </section>

        {/* Technologies - Hex Grid */}
        <section className="section_space">
          <div className="container text-center">
            <Fade direction="up" triggerOnce>
              <div className="custom-badge mb-3">VIDEO TECH STACK</div>
              <h2 className="display-5 fw-bold mb-5 text-white">Production <span className="text-orange">Intelligence</span></h2>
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
                        <h2 className="display-4 fw-bold mb-4 text-white">Visual <span className="text-orange">Legacy</span></h2>
                        <p className="text-light opacity-75 mb-5 fs-5">We transform your YouTube channel into a perpetual lead generator and brand asset.</p>
                    </Fade>
                </div>
            </div>
            
            <div className="row g-4">
              {[
                { icon: 'fa-check-circle', title: 'Viral Growth', desc: 'Maximizing the potential for your content to reach millions organically.' },
                { icon: 'fa-user-check', title: 'Targeted Views', desc: 'Attracting viewers who are actively looking for your expertise.' },
                { icon: 'fa-shield-heart', title: 'Brand Trust', desc: 'Establishing authority through high-quality video demonstrations.' },
                { icon: 'fa-money-bill-trend-up', title: 'Monetization', desc: 'Optimizing your channel for diverse revenue streams and ROI.' }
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
                    <h2 className="display-3 fw-bold mb-4 text-white">Broadcast Your <span className="text-orange">Vision</span></h2>
                    <p className="fs-5 text-light opacity-75 mb-5 mx-auto max-800">
                      Why be a spectator when you can be the star? Let's build a YouTube channel that commands attention.
                    </p>
                    <a href="/contact" className="btn-premium">
                       Launch Your Channel Strategy <i className="fa-brands fa-youtube ms-2"></i>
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
