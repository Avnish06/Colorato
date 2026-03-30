// src/pages/WireframingPrototypingPage.js
import React from 'react';
import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';
import Scrollbar from '../components/scrollbar/scrollbar';
import PageTitle from '../components/pagetitle/PageTitle';

const WireframingPrototypingPage = () => {
  return (
    <>
      <Header />
      <main className="page_content">
        <PageTitle pageTitle="Wireframing & Prototyping" pagesub="Our Process" pageTop="Services" />
        <section className="section_space">
          <div className="container">
            <h2 className="mb-4">Transforming Ideas into Visual Experiences</h2>
            <p>
              At our agency, we believe that every great product starts with a strong foundation. 
              Our <strong>Wireframing & Prototyping</strong> services help you visualize the structure, user flow, and interactions of your digital product before development begins.
            </p>
            <p>
              Through detailed wireframes and interactive prototypes, we ensure that your ideas are validated early, user expectations are met, and development risks are minimized.
            </p>
          </div>
        </section>

        {/* Our Process */}
        <section className="section_space bg-light">
          <div className="container">
            <h3 className="mb-4 text-center">Our Wireframing & Prototyping Process</h3>
            <div className="row">
              <div className="col-lg-4 col-md-6 mb-4">
                <div className="process_step p-4 shadow rounded">
                  <h5>1. Requirement Gathering</h5>
                  <p>We collaborate closely with you to understand your goals, target audience, and feature needs.</p>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 mb-4">
                <div className="process_step p-4 shadow rounded">
                  <h5>2. Sketching & Wireframing</h5>
                  <p>We create low-fidelity wireframes that map the structure, navigation, and core functionalities.</p>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 mb-4">
                <div className="process_step p-4 shadow rounded">
                  <h5>3. Interactive Prototyping</h5>
                  <p>We build clickable, interactive prototypes that simulate the user experience for early feedback.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="section_space">
          <div className="container">
            <h3 className="mb-4 text-center">Why Choose Our Wireframing & Prototyping Services?</h3>
            <ul className="list-unstyled">
              <li className="mb-2">✅ Faster project validation and improvements</li>
              <li className="mb-2">✅ Save time and reduce development costs</li>
              <li className="mb-2">✅ Focus on user-centric design from Day 1</li>
              <li className="mb-2">✅ Professional, scalable, and intuitive designs</li>
              <li className="mb-2">✅ Collaborative approach with continuous feedback</li>
            </ul>
          </div>
        </section>

      </main>
      <Footer />
      <Scrollbar />
    </>
  );
};

export default WireframingPrototypingPage;
