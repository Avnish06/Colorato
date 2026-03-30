import React from 'react';

const StatsSection = () => {
    const stats = [
        { label: 'Total Funded', value: '₹103+ Cr', icon: 'fa-chart-line' },
        { label: 'Businesses Success', value: '500+', icon: 'fa-briefcase' },
        { label: 'Projects Completed', value: '1200+', icon: 'fa-check-double' },
        { label: 'Expert Consultants', value: '50+', icon: 'fa-users-gear' }
    ];

    return (
        <section className="stats_section section_space bg-primary text-white py-5">
            <div className="container">
                <div className="row g-4 text-center">
                    {stats.map((stat, index) => (
                        <div className="col-lg-3 col-md-6" key={index}>
                            <div className="stat_box p-4 rounded-4 bg-white bg-opacity-10 hover-translate-y transition-all h-100 d-flex flex-column align-items-center justify-content-center">
                                <div className="stat_icon mb-3 bg-white bg-opacity-20 p-3 rounded-circle d-flex align-items-center justify-content-center" style={{ width: '70px', height: '70px' }}>
                                    <i className={`fa-solid ${stat.icon} fa-2x text-white`}></i>
                                </div>
                                <h3 className="display-6 fw-bold m-0">{stat.value}</h3>
                                <p className="m-0 opacity-75 fw-medium text-uppercase small tracking-wider mt-2">{stat.label}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default StatsSection;
