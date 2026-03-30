import React, { useState } from 'react';
import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';
import Scrollbar from '../components/scrollbar/scrollbar';
import PageTitle from '../components/pagetitle/PageTitle';
import Services from '../components/ServiceSection/ServiceSection';

// Importing all required images
import BannerImage from '../assets/images/x.png';
import PHPIcon from '../assets/icons/php.png';
import JSIcon from '../assets/icons/javascript.png';
import MySQLIcon from '../assets/icons/mysql.png';
import SwiftIcon from '../assets/icons/swift.png';
import TypeScriptIcon from '../assets/icons/typescript.png';
import PythonIcon from '../assets/icons/python.png';
import PostgreSQLIcon from '../assets/icons/postgresql.png'; // You missed this import earlier!
import JavaIcon from '../assets/icons/java.png';
import RubyIcon from '../assets/icons/ruby.png';
import CppIcon from '../assets/icons/cpp.png';
import ReactJsIcon from '../assets/icons/reactjs.png';
import LaravelIcon from '../assets/icons/laravel.png';
import img1 from '../images/hero/it-pic.jpeg';
import img2 from '../images/hero/it4.jpg';
import img3 from '../images/hero/office.png';


export default function XPromotion() {


  const hexStyle = {
    width: '80px',
    height: '80px',
    backgroundColor: '#fff',
    clipPath: 'polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto',
    boxShadow: '0 8px 16px rgba(0, 0, 0, 0.4)',
    transform: 'scale(1)',
    transition: 'transform 0.3s ease',
  };

  const imgStyle = {
    width: '40px',
    height: '40px',
  };

  const pStyle = {
    marginTop: '10px',
    fontWeight: '600',
  };

  const scaleUp = (e) => {
    if (e.target.tagName === 'IMG') {
      e.target.parentNode.style.transform = 'scale(1.05)';
    }
  };

  const scaleDown = (e) => {
    if (e.target.tagName === 'IMG') {
      e.target.parentNode.style.transform = 'scale(1)';
    }
  };

  return (
    <>
      <Header />
      <main className="page_content">
      <PageTitle pageTitle="X (Twitter) Promotion" pagesub="Creative Solutions" pageTop="Services" />

        {/* Banner Section */}
        <section className="section_space">
          <div className="container text-center">
            <div className="position-relative mb-5">
              <img src={BannerImage} className="img-fluid rounded" alt="Wireframing & Prototyping Banner" />

            </div>


          </div>

          {/* Service Overview */}
          <div className="py-5" style={{ backgroundColor: '#eaf3fb' }}>
            <div style={{ maxWidth: '900px', paddingLeft: '30px' }}>
            <h2 className="fw-bold mb-4 text-dark">X (Twitter) Promotion Services</h2>
<p className="fs-5 mb-3 text-dark">
  X (formerly Twitter) is an essential platform for real-time engagement, brand awareness, and thought leadership. At <strong className="text-primary">Colorato Global Innovations</strong>, Dubai & Noida, we develop effective Twitter strategies to boost your brand’s visibility and engagement through targeted campaigns.
</p>
<p className="text-muted mb-0">
  From organic tweets to paid promotions, we tailor strategies that align with your business goals, helping you connect with followers and create lasting impressions.
</p>







            </div>
          </div>
       

        {/* Our Approach */}
       <section style={{ backgroundColor: '#eaf3fb', padding: '60px 20px' }}>
  <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
    <p style={{ 
      textTransform: 'uppercase', 
      fontWeight: 'bold', 
      fontSize: '0.85rem', 
      marginBottom: '10px', 
      letterSpacing: '1px', 
      textAlign: 'left' // Align text to the left
    }}>
      Working Process
    </p>
    <h3 style={{ 
      fontWeight: 'bold', 
      marginBottom: '40px', 
      fontSize: '2.5rem', 
      textAlign: 'left' // Align text to the left
    }}>
      Our <span style={{ color: '#0047FF' }}>Approach</span>
    </h3>
  


            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'flex-start' }}>
              {/* Left Side */}
              <div style={{ flex: '0 0 50%', maxWidth: '50%', padding: '10px', boxSizing: 'border-box', minWidth: '300px' }}>
                <ul style={{ listStyle: 'none', padding: '0', margin: '0' }}>
                {['Account Optimization & Branding', 'Content Strategy & Scheduling', 'Hashtag Research & Trends', 'Engagement & Community Building'].map((step, index) => (
  <li key={index} style={{ fontWeight: 'bold', fontSize: '1.1rem', color: '#000', padding: '15px 0', borderBottom: '1px solid #d1d1d1' }}>
    {step}
  </li>
))}


                </ul>
              </div>

              {/* Right Side */}
              <div style={{ 
  flex: '0 0 50%', 
  maxWidth: '50%', 
  padding: '10px', 
  boxSizing: 'border-box', 
  display: 'flex', 
  flexDirection: 'column', 
  alignItems: 'center', 
  marginTop: '0px', /* lifted it up */
  minWidth: '300px' 
}}>
   {['Account Branding', 'Content Scheduling', 'Hashtag Research & Trends', 'Engagement Building'].map((step, index) => (
    <div 
      key={index} 
      style={{
        borderRadius: '50px', /* More rounded */
        width: '300px', /* Increased width */
        height: '120px', /* Increased height */
        backgroundColor: 'transparent',
border: '2px solid #0047FF',
color: '#0047FF',
        
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: '700',
        fontSize: '1.3rem',
      
        marginBottom: '25px',
        boxShadow: '0 8px 20px rgba(0, 71, 255, 0.2)', /* Added nice shadow */
        transition: 'all 0.3s ease',
        cursor: 'pointer',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = '#0047FF';
        e.currentTarget.style.color = '#fff';
        e.currentTarget.style.border = 'none';
        e.currentTarget.style.boxShadow = '0 12px 24px rgba(0, 71, 255, 0.3)';
      }}
      onMouseLeave={(e) => {
        if (index !== 0) {
          e.currentTarget.style.backgroundColor = 'transparent';
          e.currentTarget.style.color = '#0047FF';
          e.currentTarget.style.border = '2px solid #0047FF';
          e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 71, 255, 0.2)';
        }
      }}
    >
      {step}
    </div>
  ))}
</div>
</div></div>

        {/* Technologies Section */}
        <section style={{ backgroundColor: '#eaf3fb', padding: '80px 0' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
            <p style={{ textTransform: 'uppercase', fontSize: '0.85rem', color: '#0047FF', fontWeight: '600', marginBottom: '10px' }}>
              Our Technologies
            </p>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '40px' }}>
              We Use <span style={{ color: '#0047FF' }}>Technologies</span>
            </h2>

            {/* Icons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '40px' }}>
              {[{ icon: PHPIcon, name: 'PHP' }, { icon: JSIcon, name: 'JavaScript' }, { icon: MySQLIcon, name: 'MySQL' }, { icon: SwiftIcon, name: 'Swift' }, { icon: TypeScriptIcon, name: 'TypeScript' }, { icon: PythonIcon, name: 'Python' }, { icon: PostgreSQLIcon, name: 'PostgreSQL' }, { icon: JavaIcon, name: 'Java' }, { icon: RubyIcon, name: 'Ruby' }, { icon: CppIcon, name: 'C++' }, { icon: ReactJsIcon, name: 'React Js' }, { icon: LaravelIcon, name: 'Laravel' },].map((tech, index) => (
                <div key={index} style={{ textAlign: 'center' }}>
                  <div style={hexStyle} onMouseEnter={scaleUp} onMouseLeave={scaleDown}>
                    <img src={tech.icon} alt={tech.name} style={imgStyle} />
                  </div>
                  <p style={pStyle}>{tech.name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
{/* Services Outcome Section */}
<section style={{ backgroundColor: '#eaf3fb', width: '100%', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
  <div style={{ width: '100%', padding: '80px 20px', textAlign: 'center' }}>
    <h2 style={{ fontSize: '3rem', fontWeight: '700', marginBottom: '20px' }}>
      Services Outcome
    </h2>
    <p style={{ fontSize: '1.2rem', color: '#6c757d', maxWidth: '900px', margin: '0 auto 50px' }}>
      Here are six key points that can be associated with a digital Transformation gallery case global Digital Systems Engineer Services leader helping Fortune 500 companies on their innovation agenda:
    </p>

    {/* Bullet Points */}
    <div style={{ 
  display: 'flex', 
  justifyContent: 'center', 
  flexWrap: 'wrap', 
  gap: '100px', 
  marginBottom: '60px', 
  fontFamily: 'sans-serif'
}}>

  <ul style={{ 
    listStyle: 'none', 
    padding: '0', 
    margin: '0', 
    textAlign: 'left', 
    fontSize: '1.2rem', 
    lineHeight: '2'
  }}>
      <li><i className="fa-solid fa-check-circle text-primary me-2"></i> Twitter Ads Campaigns</li>
  <li><i className="fa-solid fa-check-circle text-primary me-2"></i> Real-Time Engagement</li>
  <li><i className="fa-solid fa-check-circle text-primary me-2"></i> Tweet Creation & Management</li>
</ul>

  <ul style={{ 
    listStyle: 'none', 
    padding: '0', 
    margin: '0', 
    textAlign: 'left', 
    fontSize: '1.2rem', 
    lineHeight: '2'
  }}>
      <li><i className="fa-solid fa-check-circle text-primary me-2"></i> Trend Analysis & Monitoring</li>
  <li><i className="fa-solid fa-check-circle text-primary me-2"></i> Influencer Collaborations</li>
  <li><i className="fa-solid fa-check-circle text-primary me-2"></i> Analytics & Reporting</li>
</ul>
</div>


    {/* Images Row */}
    <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', flexWrap: 'wrap' }}>
  <img src={img1} alt="Service Image 1" style={{ width: '400px', height: '400px', objectFit: 'cover', borderRadius: '20px' }} />
  <img src={img2} alt="Service Image 2" style={{ width: '400px', height: '400px', objectFit: 'cover', borderRadius: '20px' }} />
  <img src={img3} alt="Service Image 3" style={{ width: '400px', height: '400px', objectFit: 'cover', borderRadius: '20px' }} />
</div>

  </div>
</section></section></section>

        {/* Call to Action */}
        <section className="section_space text-center bg-light">
          <div className="container">
            <h3 className="mb-4">Ready to Bring Your Ideas to Life?</h3>
            <p>Contact <strong>Colorato Global Innovations</strong> today and let’s create a roadmap to success!</p>
            <a href="/contact-us" className="btn btn-primary mt-3">Get In Touch</a>
          </div>
        </section>

        {/* Services */}
        <Services />
      </main>

      {/* Footer and Scrollbar */}
      <Footer />
      <Scrollbar />
    </>
  );
}
