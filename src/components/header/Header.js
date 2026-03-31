import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'
import icon1 from '../../images/icons/icon_wifi.svg'
import icon2 from '../../images/icons/icon_dollar_2.svg'
import icon3 from '../../images/icons/icon_chart.svg'
import icon4 from '../../images/icons/icon_tag_2.svg'
import icon5 from '../../images/icons/icon_user_2.svg'
import icon6 from '../../images/icons/icon_users.svg'
import icon7 from '../../images/icons/icon_pen.svg'
import icon8 from '../../images/clients/client_logo_9.webp'
import icon9 from '../../images/clients/client_logo_10.webp'
import icon10 from '../../images/team/team1.jpeg'
import icon11 from '../../images/icons/icon_quote.svg'

import cases from '../../images/case/case_image_4.webp'
import MobileMenu from '../MobileMenu/MobileMenu'



const Header = (props) => {

    const [mobailActive, setMobailState] = useState(false);

    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    const [isSticky, setSticky] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 80) {
                setSticky(true);
            } else {
                setSticky(false);
            }
        };

        window.addEventListener('scroll', handleScroll);

        // Clean up
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);


    return (

        <header className="site_header site_header_1">
            <div className="header_top text-center p-0" style={{ 
                background: 'linear-gradient(to right, #89A2FF 0%, #3AB7FF 30%, #00A3A2 70%, #2E9E47 100%)',
                boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
            }}>
                <div className="marquee-container d-flex overflow-hidden w-100" style={{ padding: '10px 0', borderBottom: 'none' }}>
                    <div className="marquee-content d-flex align-items-center fw-bold text-uppercase" style={{ fontSize: '13px', letterSpacing: '1.2px', color: '#fff' }}>
                        {[1, 2, 3, 4, 5, 6].map((item) => (
                            <div key={item} className="d-flex align-items-center gap-5 px-5" style={{ whiteSpace: 'nowrap' }}>
                                <span>Smart Solutions for Modern Challenges</span>
                                <span style={{ opacity: 0.5 }}>|</span>
                                <span>Innovating the Future of AI</span>
                                <span style={{ opacity: 0.5 }}>|</span>
                                <span>Strategic IT Consulting</span>
                                <span style={{ opacity: 0.5 }}>|</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className={`header_bottom stricky  ${isSticky ? 'stricked-menu stricky-fixed' : ''}`}>
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-xl-3 col-lg-2 col-5">
                            <div className="site_logo">
                                <Link onClick={ClickHandler} className="site_link" to="/" style={{ display: 'flex', alignItems: 'center', height: '100px' }}>
                                    <img
                                        src="/image.png"
                                        alt="Colorato Global Innovations"
                                        style={{
                                            maxHeight: '100%',
                                            maxWidth: '100%',
                                            height: '72px',
                                            objectFit: 'contain',
                                            display: 'block'
                                        }}
                                    />
                                </Link>
                            </div>
                        </div>
                       

                        <div className="col-xl-6 col-lg-7 col-2">
                            <style>
                                {`
                                    .main_menu_list > li > .nav-link {
                                        font-weight: 700 !important;
                                        letter-spacing: 0.3px;
                                        color: #1B2155 !important;
                                        transition: all 0.3s ease;
                                    }
                                    .main_menu_list > li > .nav-link:hover, 
                                    .main_menu_list > li.active > .nav-link {
                                        color: #1e90ff !important;
                                        text-shadow: 0px 4px 10px rgba(30, 144, 255, 0.3);
                                    }
                                `}
                            </style>
  <nav className="main_menu navbar navbar-expand-lg">
    <div className="main_menu_inner collapse navbar-collapse justify-content-lg-center" id="main_menu_dropdown">
      <ul className="main_menu_list unordered_list justify-content-center">
        <li>
          <Link onClick={ClickHandler} className="nav-link" to="/">
            Home
          </Link>
        </li>
        
        <li className="dropdown">
          <Link onClick={ClickHandler} className="nav-link" to="/" id="company_submenu" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            About us
          </Link>
          <div className="dropdown-menu mega_menu_wrapper" aria-labelledby="company_submenu" style={{ minHeight: '75vh' }}>
            <div className="container" style={{ display: 'flex', flexDirection: 'column' }}>
              <div className="row" style={{ flex: 1 }}>
                <div className="col-lg-9 mega-menu-left-panel" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <div className="megamenu_pages_wrapper mb-5">
                    <div className="row">


                      <div className="col-lg-3 col-md-6">
                        <Link onClick={ClickHandler} className="iconbox_block_2" to="/about">
                          <span className="icon_title_wrap">
                            <small className="iconbox_icon">
                              <img src={icon2} alt="Life @ Colorato Icon" />
                            </small>
                            <small className="iconbox_title">Life @ Colorato</small>
                          </span>
                        </Link>
                      </div>

                      <div className="col-lg-3 col-md-6">
                        <Link onClick={ClickHandler} className="iconbox_block_2" to="/about">
                          <span className="icon_title_wrap">
                            <small className="iconbox_icon">
                              <img src={icon3} alt="Why Choose Us Icon" />
                            </small>
                            <small className="iconbox_title">Why choose us?</small>
                          </span>
                        </Link>
                      </div>

                      <div className="col-lg-3 col-md-6">
                        <Link onClick={ClickHandler} className="iconbox_block_2" to="/testimonial">
                          <span className="icon_title_wrap">
                            <small className="iconbox_icon">
                              <img src={icon4} alt="Testimonials Icon" />
                            </small>
                            <small className="iconbox_title">Testimonials</small>
                          </span>
                        </Link>
                      </div>

                      <div className="col-lg-3 col-md-6">
                        <Link onClick={ClickHandler} className="iconbox_block_2" to="/team">
                          <span className="icon_title_wrap">
                            <small className="iconbox_icon">
                              <img src={icon5} alt="Team Members Icon" />
                            </small>
                            <small className="iconbox_title">Team Members</small>
                          </span>
                        </Link>
                      </div>

                      <div className="col-lg-3 col-md-6">
                        <Link onClick={ClickHandler} className="iconbox_block_2" to="/career">
                          <span className="icon_title_wrap">
                            <small className="iconbox_icon">
                              <img src={icon6} alt="Careers Icon" />
                            </small>
                            <small className="iconbox_title">Careers</small>
                          </span>
                        </Link>
                      </div>

                      <div className="col-lg-3 col-md-6">
                        <Link onClick={ClickHandler} className="iconbox_block_2" to="/portfolio">
                          <span className="icon_title_wrap">
                            <small className="iconbox_icon">
                              <img src={icon3} alt="Portfolio Icon" />
                            </small>
                            <small className="iconbox_title">Portfolio</small>
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>

                  <ul className="btns_group p-0 unordered_list justify-content-start">
                    <li>
                      <Link onClick={ClickHandler} className="btn btn-primary" to="/contact">
                        <span className="btn_label" data-text="Free Consultation">Free Consultation</span>
                        <span className="btn_icon">
                          <i className="fa-solid fa-arrow-up-right"></i>
                        </span>
                      </Link>
                    </li>
                  </ul>
                </div>

                <div className="col-lg-3 mega-menu-right-panel" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <div className="site_author">
                    <div className="author_box">
                      <div className="author_image bg-light">
                        <img src={icon10} alt="Site Author" />
                      </div>
                      <div className="author_box_content">
                        <h3 className="author_name text-white">Aashu Sharma</h3>
                        <span className="author_designation text-white">CEO At Colorato Global Innovations</span>
                      </div>
                    </div>
                    <p className="mb-0 text-white">
  As the CEO of Colorato Global Innovations, I have consistently focused on clear communication of requirements, efficient use of time, and delivering results without unnecessary reinvention. At Colorato, I successfully brought this approach to fruition for our clients.
</p>

                </div>
              </div> 
            </div>
          </div>
        </div>
      </li>

      
              
                                           
                                        <li className="dropdown">
  <Link onClick={ClickHandler} className="nav-link" to="/" id="services_submenu" role="button" data-bs-toggle="dropdown" aria-expanded="false">
    Services
  </Link>
  <ul className="dropdown-menu" aria-labelledby="services_submenu">

    <li className="dropdown">
      <Link onClick={ClickHandler} className="dropdown-item" to="#" id="uiux_submenu" role="button" data-bs-toggle="dropdown" aria-expanded="false">
        UI/UX Design
      </Link>
      <ul className="dropdown-menu" aria-labelledby="uiux_submenu">
        <li> <Link onClick={ClickHandler} to="/wireframing-prototyping">Wireframing & Prototyping
                                                                                </Link></li>
        <li><Link onClick={ClickHandler} to="/user-experience-research">User Experience Research</Link></li>
        <li><Link onClick={ClickHandler} to="/services/web-ui-design">Web & Mobile UI Design</Link></li>
      </ul>
    </li>

    <li className="dropdown">
      <Link onClick={ClickHandler} className="dropdown-item" to="#" id="webdev_submenu" role="button" data-bs-toggle="dropdown" aria-expanded="false">
        Website Development
      </Link>
      <ul className="dropdown-menu" aria-labelledby="webdev_submenu">
        <li><Link onClick={ClickHandler} to="/dynamic-website-development">Dynamic Website Development</Link></li>
        <li><Link onClick={ClickHandler} to="/ecommerce-solutions">E-commerce Solutions</Link></li>
        <li><Link onClick={ClickHandler} to="/cms-development">CMS Development</Link></li>
        <li><Link onClick={ClickHandler} to="/website-maintenance">Website Maintenance</Link></li>
      </ul>
    </li>

    <li className="dropdown">
      <Link onClick={ClickHandler} className="dropdown-item" to="#" id="appdev_submenu" role="button" data-bs-toggle="dropdown" aria-expanded="false">
        App Development
      </Link>
      <ul className="dropdown-menu" aria-labelledby="appdev_submenu">
        <li><Link onClick={ClickHandler} to="/android-ios-development">Android & iOS Development</Link></li>
        <li><Link onClick={ClickHandler} to="/hybrid-app-development">Hybrid App Development</Link></li>
        <li><Link onClick={ClickHandler} to="/app-ui-ux-prototyping">App UI/UX & Prototyping</Link></li>
      </ul>
    </li>

    <li className="dropdown">
      <Link onClick={ClickHandler} className="dropdown-item" to="#" id="dm_submenu" role="button" data-bs-toggle="dropdown" aria-expanded="false">
        Digital Marketing
      </Link>
      <ul className="dropdown-menu" aria-labelledby="dm_submenu">
        <li><Link onClick={ClickHandler} to="/social-media-marketing">Social Media Marketing</Link></li>
        <li><Link onClick={ClickHandler} to="/google-ads-ppc">Google Ads & PPC</Link></li>
        <li><Link onClick={ClickHandler} to="/email-sms-marketing">Email & SMS Marketing</Link></li>
        <li><Link onClick={ClickHandler} to="/graphics-designing">Graphics Designing</Link></li>
        <li><Link onClick={ClickHandler} to="/brand-identity">Brand Identity</Link></li>
        <li><Link onClick={ClickHandler} to="/product-promotion">Product Promotion</Link></li>
      </ul>
    </li>

    <li className="dropdown">
      <Link onClick={ClickHandler} className="dropdown-item" to="#" id="seo_submenu" role="button" data-bs-toggle="dropdown" aria-expanded="false">
        SEO & Content Marketing
      </Link>
      <ul className="dropdown-menu" aria-labelledby="seo_submenu">
        <li><Link onClick={ClickHandler} to="/onoff-seo">On-Page & Off-Page SEO</Link></li>
        <li><Link onClick={ClickHandler} to="/blog-writing">Blog & Article Writing</Link></li>
        <li><Link onClick={ClickHandler} to="/keyword-research">Keyword Research & Optimization</Link></li>
      </ul>
    </li>

    <li className="dropdown">
      <Link onClick={ClickHandler} className="dropdown-item" to="#" id="brand_submenu" role="button" data-bs-toggle="dropdown" aria-expanded="false">
        Branding & Graphics
      </Link>
      <ul className="dropdown-menu" aria-labelledby="brand_submenu">
        <li><Link onClick={ClickHandler} to="/logo-brand-identity">Logo & Brand Identity</Link></li>
        <li><Link onClick={ClickHandler} to="/brochures-business-cards">Brochures & Business Cards</Link></li>
        <li><Link onClick={ClickHandler} to="/social-media-creatives">Social Media Creatives</Link></li>
      </ul>
    </li>

    <li className="dropdown">
      <Link onClick={ClickHandler} className="dropdown-item" to="#" id="smm_submenu" role="button" data-bs-toggle="dropdown" aria-expanded="false">
        Social Media Marketing
      </Link>
      <ul className="dropdown-menu" aria-labelledby="smm_submenu">
        <li><Link onClick={ClickHandler} to="/facebook-marketing">Facebook Marketing</Link></li>
        <li><Link onClick={ClickHandler} to="/youtube-promotion" >YouTube Promotion</Link></li>
        <li><Link onClick={ClickHandler} to="/instagram-marketing">Instagram Marketing</Link></li>
        <li><Link onClick={ClickHandler} to="/x-promotion">X (Twitter) Promotion</Link></li>
        <li><Link onClick={ClickHandler} to="/linkedin-portfolio">LinkedIn Portfolio</Link></li>
      </ul>
    </li>

    <li className="dropdown">
      <Link onClick={ClickHandler} className="dropdown-item" to="#" id="paid_submenu" role="button" data-bs-toggle="dropdown" aria-expanded="false">
        Paid Marketing Services
      </Link>
      <ul className="dropdown-menu" aria-labelledby="paid_submenu">
        <li><Link onClick={ClickHandler} to="/online-ads-management">Online Ads Management</Link></li>
        <li><Link onClick={ClickHandler} to="/pay-per-click-services">Pay-Per-Click Services</Link></li>
        <li><Link onClick={ClickHandler} to="/pay-per-view-services">Pay-Per-View Services</Link></li>
      </ul>
    </li>

  </ul>
</li>

                                
                                                                       
                                                                   
                                                                   
                                                                   
                                                                   
                                                           
                                                               
                                                                
                                                        
                                                   
                                       
                                        

                                        <li>
                                            <Link onClick={ClickHandler} className="nav-link fw-bold" style={{ letterSpacing: '0.2px' }} to="/blog">
                                                Blog
                                            </Link>
                                        </li>
                                        <li>
                                            <Link onClick={ClickHandler} className="nav-link fw-bold" style={{ letterSpacing: '0.2px', color: '#1e90ff' }} to="/contact">
                                                Contact Us
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </nav>
                        </div>
                        <div className="col-xl-3 col-lg-3 col-5">
                            <ul className="header_btns_group unordered_list justify-content-end">
                                <li>
                                    <button className="mobile_menu_btn" onClick={() => setMobailState(!mobailActive)} type="button" data-bs-toggle="collapse" data-bs-target="#main_menu_dropdown" aria-expanded="false" aria-label="Toggle navigation">
                                        <i className="far fa-bars"></i>
                                    </button>
                                </li>
                                <li className="d-none d-lg-block me-2">
                                    <Link onClick={ClickHandler} className="btn text-white rounded-pill px-3 py-2 fw-bold" style={{background: 'linear-gradient(135deg, #0044eb, #3b82f6)', border: 'none'}} to="/admin">
                                        <i className="fa-solid fa-shield-halved me-2"></i>
                                        Admin
                                    </Link>
                                </li>
                                <li>
                                    <Link onClick={ClickHandler} className="btn btn-outline-light" to="/contact">
                                        <span className="btn_label" data-text="Get Started">Get Started</span>
                                        <span className="btn_icon">
                                            <i className="fa-solid fa-arrow-up-right"></i>
                                        </span>
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="mobail-wrap">
                    <div className={`mobail-menu ${mobailActive ? "active" : ""}`}>
                        <div className="xb-header-menu-scroll">
                            <div className="xb-menu-close xb-hide-xl xb-close" onClick={() => setMobailState(!mobailActive)}></div>
                            <nav className="xb-header-nav">
                                <MobileMenu />
                            </nav>
                        </div>
                    </div>
                    <div className="xb-header-menu-backdrop" onClick={() => setMobailState(false)}></div>
                </div>
            </div>
        </header>

    )
}

export default Header;
