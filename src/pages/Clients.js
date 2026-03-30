import React from 'react';
import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';
import Scrollbar from '../components/scrollbar/scrollbar';
import PageTitle from '../components/pagetitle/PageTitle';

import client1 from '../assets/clients/client1.png';
import client2 from '../assets/clients/client2.png';
import client3 from '../assets/clients/client3.png';
import client4 from '../assets/clients/client4.png';
import client5 from '../assets/clients/client5.png';
import client6 from '../assets/clients/client6.png';
import client7 from '../assets/clients/client7.png';
import client8 from '../assets/clients/client8.png';
import client9 from '../assets/clients/client9.png';
import client10 from '../assets/clients/client10.png';
import client11 from '../assets/clients/client11.png';
import client12 from '../assets/clients/client12.png';
import client13 from '../assets/clients/client13.png';
import client14 from '../assets/clients/client14.png';
import client15 from '../assets/clients/client15.png';
import client16 from '../assets/clients/client16.png';

export default function OurClientsPage() {
  // Add all 15 clients here
  const clients = [
    client1, client2, client3, client4, client5, client6,
    client7, client8, client16, client10, client11, client12,
    client13, client14, client15 , client9
  ];

  return (
    <>
      <Header />
      <main className="page_content">
        <PageTitle pageTitle="Our Clients" pagesub="Partnerships & Trust" pageTop="About" />

        {/* Clients Section */}
        <section style={{ backgroundColor: '#f0f6ff', padding: '100px 20px' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
            <h2
              style={{
                fontSize: '3rem',
                fontWeight: '800',
                marginBottom: '20px',
                background: 'linear-gradient(90deg, #0047FF, #00D4FF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Trusted by Leading Brands
            </h2>
            <p style={{ fontSize: '1.15rem', color: '#5c5c5c', marginBottom: '60px' }}>
              Innovating side-by-side with industry leaders to create real-world impact.
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', // Adjust the min width for larger items
                gap: '50px',
                alignItems: 'center',
                justifyItems: 'center',
              }}
            >
              {clients.map((logo, index) => (
                <div
                  key={index}
                  style={{
                    backgroundColor: '#fff',
                    padding: '40px', // More padding to accommodate bigger images
                    borderRadius: '24px',
                    boxShadow: '0 14px 40px rgba(0,0,0,0.12)',
                    transform: 'perspective(900px) rotateX(0deg)',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    width: '280px', // Increased width for bigger logos
                    height: '180px', // Increased height to match
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'scale(1.07) rotateX(6deg)';
                    e.currentTarget.style.boxShadow = '0 20px 50px rgba(0,0,0,0.2)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'scale(1) rotateX(0deg)';
                    e.currentTarget.style.boxShadow = '0 14px 40px rgba(0,0,0,0.12)';
                  }}
                >
                  <img
                    src={logo}
                    alt={`Client ${index + 1}`}
                    style={{
                      maxWidth: '100%',
                      maxHeight: '120px', // Increased maxHeight to make logos bigger
                      objectFit: 'contain',
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section style={{ backgroundColor: '#e8f0fb', padding: '80px 20px' }}>
          <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
            <h3 style={{ fontSize: '2.2rem', fontWeight: '700', marginBottom: '30px' }}>
              What Our Clients Say
            </h3>
            <p style={{
              fontStyle: 'italic',
              color: '#333',
              fontSize: '1.2rem',
              position: 'relative',
              padding: '20px',
              backgroundColor: '#fff',
              borderRadius: '12px',
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
              lineHeight: '1.6',
            }}>
              <span style={{ fontSize: '2.5rem', position: 'absolute', top: '-20px', left: '-10px', color: '#0047FF' }}>&ldquo;</span>
              Colorato Global Innovations has been an exceptional partner in our digital journey. Their expertise and dedication have exceeded our expectations.
              <br />
              <strong>— CTO, Global Logistics Co.</strong>
            </p>
          </div>
        </section>

        {/* Call to Action */}
        <section style={{ backgroundColor: '#f4f9ff', padding: '80px 20px', textAlign: 'center' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h3 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '20px' }}>
              Join Our Growing Client Family
            </h3>
            <p style={{ fontSize: '1.1rem', color: '#555' }}>
              Ready to elevate your business? Partner with <strong>Colorato Global Innovations</strong> and experience innovation that delivers.
            </p>
            <a
              href="/contact-us"
              style={{
                marginTop: '30px',
                display: 'inline-block',
                padding: '14px 32px',
                background: 'linear-gradient(90deg, #0047FF, #00D4FF)',
                color: '#fff',
                borderRadius: '40px',
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '1rem',
                transition: 'transform 0.2s ease-in-out',
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              Contact Us
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <Scrollbar />
    </>
  );
}
