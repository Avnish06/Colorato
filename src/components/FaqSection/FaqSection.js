import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './FaqSection.scss';

const FaqSection = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeTab, setActiveTab] = useState('General');

    const faqs = [
        {
            question: "What core services does Colorato specialize in?",
            answer: "Colorato is a full-service digital agency specializing in Digital Marketing, Mobile App Development, UI/UX Design, and Strategic SEO. We provide end-to-end solutions to help businesses scale effectively in the digital landscape.",
            category: "General"
        },
        {
            question: "How long does it typically take to complete a project?",
            answer: "Project timelines vary based on complexity. A standard website development project usually takes 4-8 weeks, while complex mobile apps might take 3-5 months. We provide detailed milestone charts before every project start.",
            category: "Process"
        },
        {
            question: "Do you offer post-launch support and maintenance?",
            answer: "Yes, we provide 24/7 technical support and flexible maintenance packages to ensure your digital products stay updated, secure, and high-performing long after the initial launch.",
            category: "General"
        },
        {
            question: "What is your typical project payment structure?",
            answer: "Usually, we follow a milestone-based payment plan: 30% advance, 40% upon prototype approval, and 30% after final delivery and training. This ensures transparency and alignment with project progress.",
            category: "Timeline"
        },
        {
            question: "How do I start a consultation for my business?",
            answer: "Starting with Colorato is easy! You can book a free consultation via our 'Talk to Expert' button, where our specialists will analyze your requirements and provide a tailored digital strategy.",
            category: "General"
        }
    ];

    const filteredFaqs = faqs.filter(faq => 
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) && 
        (activeTab === 'General' || faq.category === activeTab)
    );

    const toggleAccordion = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className="faq-section-dark">
            <div className="container">
                <div className="faq-header text-center mb-5">
                    <h2 className="faq-title">Everything You Need to <span className="highlight-orange">Know</span></h2>
                    <p className="faq-subtitle">Find answers to common questions about Colorato and our premium services.</p>
                </div>

                <div className="search-filter-wrap mb-5">
                    <div className="search-bar mb-4">
                        <i className="fa-solid fa-magnifying-glass search-icon"></i>
                        <input 
                            type="text" 
                            placeholder="Search your question..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    
                    <div className="filter-pills justify-content-center">
                        {['General', 'Eligibility', 'Process', 'Timeline'].map((tab) => (
                            <button 
                                key={tab}
                                className={`pill-btn ${activeTab === tab ? 'active' : ''}`}
                                onClick={() => setActiveTab(tab)}
                            >
                                <i className={`fa-solid ${tab === 'General' ? 'fa-circle-info' : tab === 'Eligibility' ? 'fa-file-contract' : tab === 'Process' ? 'fa-clock' : 'fa-building'}`}></i>
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="row g-4 justify-content-center">
                    <div className="col-lg-8">
                        <div className="faq-accordion">
                            {filteredFaqs.map((faq, index) => (
                                <div 
                                    key={index} 
                                    className={`faq-item ${activeIndex === index ? 'active' : ''}`}
                                    onClick={() => toggleAccordion(index)}
                                >
                                    <div className="faq-question">
                                        <span className="index-circle">{index + 1}</span>
                                        <h4>{faq.question}</h4>
                                        <i className={`fa-solid ${activeIndex === index ? 'fa-chevron-up' : 'fa-chevron-down'} arrow-icon`}></i>
                                    </div>
                                    <div className="faq-answer">
                                        <div className="answer-inner">
                                            {faq.answer}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="col-lg-4">
                        <div className="faq-sidebar">
                            <div className="sidebar-card contact-card">
                                <div className="card-top">
                                    <h3>Still have questions?</h3>
                                    <p>Our digital experts are here to help you choose the best strategy for your business.</p>
                                </div>
                                <Link to="/contact">
                                    <button className="cta-white-btn w-100 mt-4">Talk to Expert</button>
                                </Link>
                                <div className="floating-icon">
                                    <i className="fa-solid fa-circle-question"></i>
                                </div>
                            </div>

                            <div className="sidebar-card info-card mt-4">
                                <div className="info-header">
                                    <i className="fa-solid fa-circle-info"></i>
                                    <h4>Important Note</h4>
                                </div>
                                <p>Project strategies and timelines may shift based on specific market needs. We keep our clients updated with real-time progress reports.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FaqSection;
