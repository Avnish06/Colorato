import React from 'react';

const CoreValues = () => {
    const values = [
        {
            title: 'Innovation First',
            desc: 'We constantly push the boundaries of what is possible in tech.',
            icon: 'fa-lightbulb',
            color: 'text-primary',
            bg: 'bg-primary-subtle'
        },
        {
            title: 'Customer Success',
            desc: 'Your growth is our primary metric for success.',
            icon: 'fa-chart-line',
            color: 'text-success',
            bg: 'bg-success-subtle'
        },
        {
            title: 'Integrity',
            desc: 'We build trust through transparency and honest partnerships.',
            icon: 'fa-shield-halved',
            color: 'text-info',
            bg: 'bg-info-subtle'
        },
        {
            title: 'Excellence',
            desc: 'We settle for nothing less than world-class quality in every line of code.',
            icon: 'fa-award',
            color: 'text-warning',
            bg: 'bg-warning-subtle'
        },
        {
            title: 'Collaboration',
            desc: 'We work as an extension of your team, not just a service provider.',
            icon: 'fa-users-line',
            color: 'text-danger',
            bg: 'bg-danger-subtle'
        },
        {
            title: 'Agility',
            desc: 'We move fast and adapt to the ever-changing digital landscape.',
            icon: 'fa-bolt',
            color: 'text-secondary',
            bg: 'bg-secondary-subtle'
        }
    ];

    return (
        <section id="values" className="core_values_section section_space bg-light">
            <div className="container">
                <div className="heading_block text-center mb-5">
                    <div className="heading_focus_text">
                        <span className="badge bg-dark text-white rounded-pill px-3 py-2 uppercase tracking-widest fw-bold small">Our DNA</span>
                    </div>
                    <h2 className="heading_text display-5 fw-bold mt-3">The Values That <span className="text-primary">Drive Us</span></h2>
                </div>
                <div className="row g-4">
                    {values.map((value, index) => (
                        <div className="col-lg-4 col-md-6" key={index}>
                            <div className="value_card p-5 bg-white rounded-4 shadow-sm h-100 transition-all hover-translate-y border border-transparent hover-border-primary">
                                <div className={`icon_box ${value.bg} ${value.color} p-4 rounded-4 d-inline-flex align-items-center justify-content-center mb-4`} style={{ width: '80px', height: '80px' }}>
                                    <i className={`fa-solid ${value.icon} fa-2x`}></i>
                                </div>
                                <h4 className="fw-bold mb-3">{value.title}</h4>
                                <p className="text-muted mb-0 lh-base">{value.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CoreValues;
