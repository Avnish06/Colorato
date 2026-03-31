import React from 'react';
import Services from '../../api/service'
import { Link } from "react-router-dom";

const ServiceSection = (props) => {
    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    return (
        <section className="service_section section_space bg-white">
            <div className="container">
                <div className="heading_block text-center mb-5">
                    <div className="badge bg-primary-subtle text-primary mb-2 px-3 py-2 rounded-pill">OUR SPECIALIZATION</div>
                    <h2 className="display-5 fw-bold text-dark">
                        Featured <span className="text-primary">Services</span>
                    </h2>
                </div>

                <div className="row g-4">
                    {Services.slice(0, 6).map((service, srv) => (
                        <div className="col-lg-4 col-md-6" key={srv}>
                            <div className="service_card h-100 p-4 rounded-4 border-0 hover-translate-y transition-all d-flex flex-column" style={{ backgroundColor: '#EAF3FF' }}>
                                <div className="icon_wrapper bg-primary text-white rounded-3 d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '45px', height: '45px' }}>
                                    <i className={`fa-solid ${service.icon || 'fa-laptop-code'} fa-lg`}></i>
                                </div>
                                <h3 className="h5 fw-bold mb-3" style={{ color: '#0B1120' }}>
                                    <Link onClick={ClickHandler} to={`/service-single/${service.slug}`} className="text-decoration-none" style={{ color: 'inherit' }}>
                                        {service.title}
                                    </Link>
                                </h3>
                                <p className="text-muted mb-4 small flex-grow-1" style={{ fontSize: '13.5px', lineHeight: '1.6' }}>
                                    {service.description || "Delivering high-quality solutions tailored to your business needs and digital growth."}
                                </p>
                                <div className="footer_links mt-auto">
                                    <Link onClick={ClickHandler} to={`/service-single/${service.slug}`} className="text-primary fw-bold text-decoration-none small d-inline-flex align-items-center transition-all hover-arrow">
                                        Explore More <i className="fa-solid fa-arrow-right ms-2 fs-7"></i>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-5">
                    <Link onClick={ClickHandler} className="btn btn-view-all" to="/service">
                        View All Services &nbsp;<i className="fa-solid fa-arrow-right"></i>
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default ServiceSection;
