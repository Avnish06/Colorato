import React, { Fragment, useState, useEffect } from 'react';
import { useParams } from 'react-router-dom'

import axios from 'axios';
import Header from '../../components/header/Header';
import PageTitle from '../../components/pagetitle/PageTitle'
import Scrollbar from '../../components/scrollbar/scrollbar'
import Footer from '../../components/footer/Footer';
import CtaSection from '../../components/CtaSection/CtaSection';
import ProcessTechnology from '../../components/software-company-components/ProcessTechnology/ProcessTechnology';
import srImg from '../../images/services/service_details_image_1.webp'
import srImg2 from '../../images/services/service_details_image_2.webp'
import srImg3 from '../../images/services/service_details_image_3.webp'
import icon from '../../images/icons/icon_check_3.svg'

const ServiceSinglePage = () => {
    const { slug } = useParams();
    const [serviceDetails, setServiceDetails] = useState(null);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        const fetchService = async () => {
            try {
                const { data } = await axios.get(`http://localhost:5000/api/services/${slug}`);
                setServiceDetails(data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching service details:', error);
                setLoading(false);
            }
        };
        fetchService();
        window.scrollTo(0, 0);
    }, [slug]);

    if (loading) return null;
    if (!serviceDetails) return <div className="text-center py-5 mt-5"><h3>Service Not Found</h3></div>;

    return (
        <Fragment>
            <Header />
            <main className="page_content service-single-page">
                <PageTitle pageTitle={serviceDetails.title} pagesub={'Details 😍'} pageTop={'Services'} />
                <section className="service_details_section section_space bg-light">
                    <div className="container">
                        <div className="details_item_image position-relative mb-5">
                            <img src={serviceDetails.image || srImg} alt={serviceDetails.title} className="rounded-4 shadow-lg w-100" style={{ maxHeight: '500px', objectFit: 'cover' }} />

                        </div>
                        
                        <div className="row">
                            <div className="col-lg-8">
                                <h2 className="details_item_title fw-bold text-dark mb-4">{serviceDetails.title}</h2>
                                <div className="service_long_description mb-5">
                                    {serviceDetails.longDescription ? (
                                        serviceDetails.longDescription.split('\n').map((paragraph, i) => (
                                            <p key={i} className="lead text-muted mb-4">{paragraph}</p>
                                        ))
                                    ) : (
                                        <p className="lead text-muted">{serviceDetails.description}</p>
                                    )}
                                </div>

                                <ProcessTechnology />

                                <h3 className="details_item_info_title mt-5">Core Features & Benefits</h3>
                                <p className="mb-4">
                                    We provide comprehensive solutions that ensure your business stays ahead of the competition. 
                                    Our {serviceDetails.title} service delivers the following key outcomes:
                                </p>
                                <div className="row mb-5">
                                    <div className="col-lg-6">
                                        <ul className="icon_list unordered_list_block">
                                            {serviceDetails.features && serviceDetails.features.slice(0, 3).map((feature, i) => (
                                                <li key={i}>
                                                    <span className="icon_list_icon">
                                                        <img src={icon} alt="Check Icon"/>
                                                    </span>
                                                    <span className="icon_list_text">{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="col-lg-6">
                                        <ul className="icon_list unordered_list_block">
                                            {serviceDetails.features && serviceDetails.features.slice(3, 6).map((feature, i) => (
                                                <li key={i}>
                                                    <span className="icon_list_icon">
                                                        <img src={icon} alt="Check Icon"/>
                                                    </span>
                                                    <span className="icon_list_text">{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="col-lg-4">
                                <div className="service_sidebar bg-white p-4 rounded-4 shadow-sm">
                                    <div className="stats_card mb-4 p-4 rounded-4 bg-primary text-white text-center">
                                        <h2 className="display-4 fw-bold mb-0">{serviceDetails.stats || 'Premium'}</h2>
                                        <p className="m-0 opacity-75">{serviceDetails.statsLabel || 'Quality Assured'}</p>
                                    </div>
                                    
                                    <h5 className="fw-bold mb-3">Service Category</h5>
                                    <div className="tag_cloud mb-4">
                                        <span className="badge bg-light text-dark rounded-pill px-3 py-2 me-2 mb-2">{serviceDetails.category}</span>
                                    </div>

                                    <h5 className="fw-bold mb-3">Technologies Used</h5>
                                    <div className="tag_cloud mb-4">
                                        {serviceDetails.tags && serviceDetails.tags.map((tag, i) => (
                                            <span key={i} className="badge bg-secondary bg-opacity-10 text-secondary border-0 me-2 mb-2 px-3 py-2">{tag}</span>
                                        ))}
                                    </div>

                                    <div className="sidebar_cta mt-4">
                                        <button className="btn btn-primary w-100 py-3 rounded-pill fw-bold">Get a Proposal</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <CtaSection />
            <Footer />
            <Scrollbar />

        </Fragment>
    )
};

export default ServiceSinglePage;