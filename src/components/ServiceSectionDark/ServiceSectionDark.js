import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import CountUp from 'react-countup';
import './ServiceSectionDark.scss';
import axios from 'axios';

const ServiceSectionDark = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const servicesData = [
    {
      id: 1,
      title: "CRM Software",
      subTitle: "Customer Management",
      category: "Software",
      stat: "3x",
      statLabel: "Faster Sales",
      description: "Streamline customer relationships with custom CRM solutions. Track leads, automate sales pipeline, and boost conversions.",
      icon: "fa-database",
      themeColor: "#3b82f6", // Blue
      features: ["Lead tracking & automation", "Sales pipeline management", "Customer analytics dashboard"],
      tags: ["Zoho CRM", "Custom Solutions", "Integration API"]
    },
    {
      id: 2,
      title: "Digital Marketing",
      subTitle: "360° Online Presence",
      category: "Marketing",
      stat: "5x",
      statLabel: "More Leads",
      description: "Complete digital marketing solutions from SEO to paid ads. Drive traffic, generate leads, and grow your brand online.",
      icon: "fa-bullhorn",
      themeColor: "#8b5cf6", // Purple
      features: ["SEO & content marketing", "Google/Facebook ads", "Social media management"],
      tags: ["Google Ads", "Meta Business", "SEO Tools"]
    },
    {
      id: 3,
      title: "Email Marketing",
      subTitle: "Automated Campaigns",
      category: "Marketing",
      stat: "40%",
      statLabel: "Open Rate",
      description: "Design, automate, and track email campaigns that convert. Build customer relationships with personalized messaging.",
      icon: "fa-envelope",
      themeColor: "#ec4899", // Pink
      features: ["Automated email sequences", "Template design & testing", "Performance analytics"],
      tags: ["Mailchimp", "SendGrid", "Custom SMTP"]
    },
    {
      id: 4,
      title: "WhatsApp Marketing",
      subTitle: "Direct Customer Reach",
      category: "Marketing",
      stat: "98%",
      statLabel: "Open Rate",
      description: "Engage customers on WhatsApp with bulk messaging, chatbots, and automated responses. 98% open rate guaranteed.",
      icon: "fa-comment-dots",
      themeColor: "#22c55e", // Green
      features: ["Bulk messaging campaigns", "AI chatbot integration", "Click-to-WhatsApp ads"],
      tags: ["WhatsApp Business API", "Chatbots", "Analytics"]
    },
    {
      id: 5,
      title: "Website Development",
      subTitle: "Modern & Responsive",
      category: "Software",
      stat: "<3s",
      statLabel: "Load Time",
      description: "Professional websites and web applications built with latest technologies. Fast, secure, and mobile-optimized.",
      icon: "fa-globe",
      themeColor: "#0ea5e9", // Sky Blue
      features: ["Custom web development", "E-commerce platforms", "Mobile-responsive design"],
      tags: ["React/Next.js", "WordPress", "Shopify"]
    },
    {
      id: 6,
      title: "Mobile App Development",
      subTitle: "iOS & Android",
      category: "Software",
      stat: "4.8★",
      statLabel: "Avg Rating",
      description: "Native and cross-platform mobile apps for your business. Seamless user experience across all devices.",
      icon: "fa-mobile-screen-button",
      themeColor: "#6366f1", // Indigo
      features: ["Native & hybrid apps", "App store optimization", "Push notification system"],
      tags: ["React Native", "Flutter", "Native iOS/Android"]
    },
    {
      id: 7,
      title: "SEO Optimization",
      subTitle: "Rank Higher on Google",
      category: "Marketing",
      stat: "Top 3",
      statLabel: "Rankings",
      description: "Comprehensive SEO services to improve search rankings. On-page, off-page, and technical SEO expertise.",
      icon: "fa-magnifying-glass",
      themeColor: "#f97316", // Orange
      features: ["Keyword research & strategy", "On-page optimization", "Link building & content"],
      tags: ["Google Search Console", "Ahrefs", "SEMrush"]
    },
    {
      id: 8,
      title: "Social Media Marketing",
      subTitle: "Build Your Brand",
      category: "Marketing",
      stat: "10x",
      statLabel: "Engagement",
      description: "Grow your social media presence with engaging content, influencer partnerships, and targeted campaigns.",
      icon: "fa-users-between-lines",
      themeColor: "#f43f5e", // Rose
      features: ["Content creation & posting", "Influencer collaborations", "Paid social campaigns"],
      tags: ["Instagram", "LinkedIn", "Facebook"]
    },
    {
      id: 9,
      title: "UI/UX Design",
      subTitle: "User-Centric Interfaces",
      category: "Creative",
      stat: "95%",
      statLabel: "User Satisfaction",
      description: "Crafting beautiful, intuitive, and high-converting digital experiences. We focus on user empathy and business goals.",
      icon: "fa-palette",
      themeColor: "#a855f7", // Violet
      features: ["User Research & Persona", "Wireframing & Prototyping", "High-Fidelity UI Design"],
      tags: ["Figma", "Adobe XD", "Prototyping"]
    },
    {
      id: 10,
      title: "Graphic Design",
      subTitle: "Visual Storytelling",
      category: "Creative",
      stat: "100+",
      statLabel: "Brand Identity",
      description: "Transforming ideas into stunning visuals. From logos to complete brand identities, we make you stand out.",
      icon: "fa-pen-nib",
      themeColor: "#f59e0b", // Amber
      features: ["Logo & Brand Design", "Marketing Collaterals", "Social Media Graphics"],
      tags: ["Illustrator", "Photoshop", "Canva"]
    }
  ];

  const categories = ['All', 'Marketing', 'Software', 'Creative'];

  const filteredServices = activeFilter === 'All' 
    ? servicesData 
    : servicesData.filter(service => service.category === activeFilter);

  const ClickHandler = () => {
    window.scrollTo(10, 0);
  };

  return (
    <section className="service-section-dark">
      <div className="container">
        
        {/* Filter Tabs */}
        <div className="filter-tabs-wrapper mb-5">
          <ul className="filter-tabs unordered_list justify-content-center">
            {categories.map((cat) => (
              <li key={cat}>
                <button 
                  className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
                  onClick={() => setActiveFilter(cat)}
                >
                  <i className={`fa-solid ${cat === 'All' ? 'fa-fire' : cat === 'Marketing' ? 'fa-chart-line' : cat === 'Software' ? 'fa-code' : 'fa-pen-nib'}`}></i>
                  {cat} {cat === 'All' ? <span className="count-badge">{servicesData.length}</span> : <span className="count-badge">{servicesData.filter(s => s.category === cat).length}</span>}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="row g-4 justify-content-center">
          {filteredServices.map((service) => (
            <div className="col-lg-4 col-md-6" key={service.id}>
              <div className="service-card-dark" style={{ '--theme-color': service.themeColor }}>
                <div className="card-top">
                  <div className="icon-box-wrap">
                    <div className="icon-box" style={{ background: `${service.themeColor}1a`, color: service.themeColor }}>
                      <i className={`fa-solid ${service.icon}`}></i>
                    </div>
                  </div>
                  <div className="stats-box text-end">
                    <h4 style={{ color: service.themeColor }}>{service.stat}</h4>
                    <p>{service.statLabel}</p>
                  </div>
                </div>

                <div className="card-body-dark">
                  <h3>{service.title}</h3>
                  <div className="sub-tag" style={{ color: service.themeColor }}>{service.subTitle}</div>
                  <p className="desc">{service.description}</p>

                  <ul className="feature-list">
                    {service.features.map((feature, i) => (
                      <li key={i}>
                        <i className="fa-solid fa-circle-check" style={{ color: service.themeColor }}></i> {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="tag-cloud mt-4">
                    {service.tags.map((tag, i) => (
                      <span key={i} className="tech-tag">{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="card-footer-dark mt-4">
                  <Link onClick={ClickHandler} to="/service" className="learn-more-btn">
                    Learn More <i className="fa-solid fa-chevron-right"></i>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceSectionDark;
