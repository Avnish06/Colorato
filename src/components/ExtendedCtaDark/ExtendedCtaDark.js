import React from 'react';
import { Link } from 'react-router-dom';
import CountUp from 'react-countup';
import '../ServiceSectionDark/ServiceSectionDark.scss';

const ExtendedCtaDark = () => {
  const ClickHandler = () => {
    window.scrollTo(10, 0);
  };

  return (
    <section className="service-section-dark pb-5" style={{paddingTop: 0}}>
      <div className="container">
        <div className="cta-extended-dark pt-5">
          <div className="cta-banner-card">
            <div className="cta-icon-top">
              <i className="ti-shine"></i>
            </div>
            <h2>Ready to Transform Your <span className="text-orange">Business Digitally?</span></h2>
            <p>Get a consultation and custom digital strategy tailored to your business goals. Let's grow together!</p>
            <div className="cta-buttons">
              <Link onClick={ClickHandler} to="/contact" className="btn-get-consultation">
                Get Consultation <i className="ti-arrow-right"></i>
              </Link>
              <Link onClick={ClickHandler} to="/portfolio" className="btn-view-portfolio">
                View Our Portfolio
              </Link>
            </div>
          </div>

          <div className="cta-stats-row mt-5">
            <div className="row g-4 justify-content-center">
              <div className="col-lg-3 col-md-6">
                <div className="cta-stat-box">
                  <div className="stat-icon-wrapper blue">
                    <i className="fa-solid fa-check-double"></i>
                  </div>
                  <h3><CountUp end={250} duration={3} enableScrollSpy scrollSpyOnce />+</h3>
                  <p>Projects Delivered</p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="cta-stat-box">
                  <div className="stat-icon-wrapper green">
                    <i className="fa-solid fa-users"></i>
                  </div>
                  <h3><CountUp end={180} duration={3} enableScrollSpy scrollSpyOnce />+</h3>
                  <p>Happy Clients</p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="cta-stat-box">
                  <div className="stat-icon-wrapper purple">
                    <i className="fa-solid fa-bullhorn"></i>
                  </div>
                  <h3><CountUp end={500} duration={3} enableScrollSpy scrollSpyOnce />+</h3>
                  <p>Digital Campaigns</p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="cta-stat-box">
                  <div className="stat-icon-wrapper orange">
                    <i className="fa-solid fa-chart-line"></i>
                  </div>
                  <h3><CountUp end={300} duration={3} enableScrollSpy scrollSpyOnce />%</h3>
                  <p>Average ROI</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExtendedCtaDark;
