import React from 'react';
import Bg from '../../images/hero/office.png'
import { Link } from "react-router-dom";

const CtaSection = (props) => {

    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    return (
        <section className="calltoaction_section section_space position-relative overflow-hidden" style={{ 
            backgroundImage: `linear-gradient(rgba(11, 17, 32, 0.8), rgba(0, 68, 235, 0.6)), url(${Bg})`,
            backgroundAttachment: 'fixed',
            padding: '100px 0'
        }}>
            <div className="container">
                <div className=" glass_cta_box text-center p-5 rounded-5" style={{ 
                    background: 'rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    boxShadow: '0 30px 60px rgba(0,0,0,0.1)'
                }}>
                    <div className="heading_block text-white mb-5">
                        <h2 className="display-4 fw-bold mb-3" style={{ letterSpacing: '-1px' }}>
                            Ready to Transform Your Business?
                        </h2>
                        <p className="lead mb-0 opacity-75">
                            Our team of experts is ready to collaborate with you every step of the way, <br className="d-none d-md-block" /> from initial consultation to implementation.
                        </p>
                    </div>
                    <Link onClick={ClickHandler} to="/contact" className="btn_premium" style={{ maxWidth: '280px', margin: '0 auto' }}>
                        <span className="btn_label">Contact Us Today!</span>
                        <i className="fa-solid fa-paper-plane ms-2"></i>
                    </Link>
                </div>
            </div>
            {/* Background Glow */}
            <div style={{ position: 'absolute', top: '10%', right: '10%', width: '300px', height: '300px', background: 'rgba(249, 115, 22, 0.15)', filter: 'blur(100px)', borderRadius: '50%' }}></div>
        </section>
    );
}

export default CtaSection;
