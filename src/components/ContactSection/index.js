import React from 'react'
import ContactForm from '../ContactFrom/ContactForm'
import './ContactSection.css'

const ContactSection = (props) => {
    return (
        <section className="contact_section_premium">
            <div className="particle particle_1"></div>
            <div className="particle particle_2"></div>
            <div className="particle particle_3"></div>
            <div className="bg_glow_1"></div>
            <div className="bg_glow_2"></div>
            
            <div className="container contact_container">
                <div className="row g-4 d-flex justify-content-center">
                    <div className="col-lg-4 col-md-6">
                        <div className="glass_iconbox text-center">
                            <div className="iconbox_icon_wrapper">
                                <i className="fa-solid fa-location-dot"></i>
                            </div>
                            <h3 className="iconbox_title_premium">Location</h3>
                            <p className="text-muted mb-0 small">
                                Dubai & Noida
                            </p>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                        <div className="glass_iconbox text-center">
                            <div className="iconbox_icon_wrapper">
                                <i className="fa-solid fa-envelope"></i>
                            </div>
                            <h3 className="iconbox_title_premium">Email</h3>
                            <p className="text-muted mb-0 small">support@coloratoglobal.com</p>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                        <div className="glass_iconbox text-center">
                            <div className="iconbox_icon_wrapper">
                                <i className="fa-solid fa-clock"></i>
                            </div>
                            <h3 className="iconbox_title_premium">Visit Us</h3>
                            <p className="text-muted mb-0 small">Mon - Sat: 10am - 6pm</p>
                            <p className="text-muted mb-0 small">Sunday: Closed</p>
                        </div>
                    </div>
                </div>

                <div className="row mt-5 pt-lg-5 align-items-stretch">
                    <div className="col-lg-7">
                        <div className="premium_form_container">
                            <h3 className="form_title_premium">Send Us A Message</h3>
                            <p className="form_subtitle_premium">
                                Give us a chance to serve and bring magic to your brand.
                            </p>
                            <div className="premium_form">
                                <ContactForm isPremium={true} />
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-5">
                        <div className="map_premium_wrapper">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2734.9201215481557!2d77.00477957421681!3d28.49333679039045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d176dc6daaf15%3A0x5d75332a8770e346!2sColorato%20Technologies!5e1!3m2!1sen!2sin!4v1745665909875!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0, minHeight: '450px' }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Colorato Global Innovations Location"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ContactSection;