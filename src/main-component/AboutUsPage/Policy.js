import React from 'react';
import sIcon1 from '../../images/icons/icon_clock.svg'
import sIcon2 from '../../images/icons/icon_dart_board_2.svg'
import sIcon3 from '../../images/icons/icon_target.svg'

const Policy = [
    {
        title: 'From Vision to Reality',
        subTitle: 'Turning bold visions into real-world success stories through innovation, dedication, and transformative solutions.',
        icon: sIcon1,
    },
    {
        title: 'Our Mission',
        subTitle: 'Empowering businesses with innovative, customized technology solutions that drive digital transformation, operational excellence, and sustainable growth worldwide.',
        icon: sIcon2,
    },
    {
        title: 'Our Vision',
        subTitle: 'To be the most trusted partner in digital innovation, enabling organizations to thrive in an ever-evolving technological landscape.'

,
        icon: sIcon3,
    },


]


const PolicySection = (props) => {

    return (
        <section className="policy_section bg-light">
            <div className="container">
                <div className="row">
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
