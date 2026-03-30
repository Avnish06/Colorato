import React from 'react';

const Timeline = () => {
    const milestones = [
        {
            year: '2014',
            title: 'Our Journey Began',
            desc: 'Colorato Global Innovations was founded with a vision to redefine IT services across Dubai & Noida.'
        },
        {
            year: '2016',
            title: 'First Major Milestone',
            desc: 'Expanded our team to 50+ experts and landed our first Fortune 500 client.'
        },
        {
            year: '2019',
            title: 'Global Expansion',
            desc: 'Started providing remote services to clients across Europe and North America.'
        },
        {
            year: '2021',
            title: 'Innovation Award',
            desc: 'Recognized as one of the fastest-growing tech agencies in Dubai & Noida.'
        },
        {
            year: '2024',
            title: '₹103+ Cr Funded',
            desc: 'Successfully enabled massive funding for our portfolio businesses through digital transformation.'
        }
    ];

    return (
        <section className="timeline_section section_space bg-white pb-5">
            <div className="container">
                <div className="heading_block text-center mb-5 pb-4">
                    <h2 className="heading_text display-5 fw-bold">Built on a Legacy of <span className="text-primary">Success</span></h2>
                    <p className="text-muted mt-3">From a small startup to a leading tech giant, here's how we've grown.</p>
                </div>
                <div className="timeline_wrap position-relative">
                    {/* Center Line for Desktop */}
                    <div className="timeline_line d-none d-lg-block position-absolute start-50 translate-middle-x bg-primary bg-opacity-20 h-100" style={{ width: '4px', top: 0 }}></div>
                    
                    <div className="row g-5">
                        {milestones.map((item, index) => (
                            <div className={`col-12 d-flex flex-column flex-lg-row align-items-center ${index % 2 === 0 ? '' : 'flex-lg-row-reverse'}`} key={index}>
                                <div className="col-lg-5 p-4 bg-light rounded-4 border border-white shadow-sm transition-all hover-translate-y">
                                    <div className="d-flex align-items-center gap-3 mb-2">
                                        <span className="badge bg-primary text-white p-2 px-3 rounded-pill fw-bold">{item.year}</span>
                                        <h4 className="fw-bold mb-0">{item.title}</h4>
                                    </div>
                                    <p className="text-muted mb-0">{item.desc}</p>
                                </div>
                                
                                {/* Center Circle for Desktop */}
                                <div className="col-lg-2 d-none d-lg-flex justify-content-center z-3">
                                    <div className="milestone_dot bg-primary border border-white border-4 rounded-circle shadow" style={{ width: '24px', height: '24px' }}></div>
                                </div>
                                
                                <div className="col-lg-5 d-none d-lg-block"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Timeline;
