import React from 'react';
import sIcon1 from '../../images/icons/icon_doc.svg'
import sIcon2 from '../../images/icons/icon_analysis.svg'
import sIcon3 from '../../images/icons/icon_headphone_2.svg'

const Policy = [
    {
        title: 'Expertise You Can Rely On ',
        subTitle: 'As a leading IT company based in Dubai & Noida, our team brings years of experience and deep industry knowledge across various tech domains. Whether it’s web development, app development, SEO services, or digital marketing, we have the expertise to deliver results that truly matter. ',
        icon: sIcon1,
    },
    {
        title: 'Fastest Delivery',
        subTitle: 'Fastest Delivery" typically refers to service or process that emphasizes',
        icon: sIcon2,
    },
    {
        title: 'Client-Centric Focus ',
        subTitle: 'At Colorato Global Innovations, your success is our success. We take the time to understand your business and collaborate closely with you throughout the process. Our approach is all about building long-term partnerships, not just completing projects.',
        icon: sIcon3,
    },


]


const PolicySection = (props) => {

    return (
        <section className="policy_section section_space">
            <div className="container">
                <div className="heading_block">
                    <div className="row justify-content-lg-between">
                        <div className="col-lg-6">
                            <h2 className="heading_text mb-0">
                            Why Our Services are Better Than Others?
                            </h2>
                        </div>
                        <div className="col-lg-5">
                            <p className="heading_description mb-0">
                            At Colorato Global Innovations, we’re more than just an IT company—we’re your trusted partner in digital transformation. Here’s why businesses in Dubai & Noida, and beyond choose us to help them thrive in the digital era: 
                            </p>
                        </div>
                    </div>
                </div>
                <div className="row pricing_policy_wrap">
                    {Policy.map((policy, pitem) => (
                        <div className="col-lg-4" key={pitem}>
                            <div className="iconbox_block">
                                <div className="iconbox_icon">
                                    <img src={policy.icon} alt="Dollar SVG Icon" />
                                </div>
                                <div className="iconbox_content">
                                    <h3 className="iconbox_title">{policy.title}</h3>
                                    <p className="mb-0">
                                        {policy.subTitle}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default PolicySection;
