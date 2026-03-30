import React from 'react';
import './RoadmapSection.scss';

const RoadmapSection = () => {
    return (
        <section className="roadmap-section">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <div className="roadmap-header text-center">
                            <div className="roadmap-badge">OUR PROCESS</div>
                            <h2>How We Make It <span className="text-orange">Happen</span></h2>
                            <p>A proven 4-step roadmap that takes you from the initial idea all the way to a successful launch and scaling.</p>
                        </div>
                    </div>
                </div>

                <div className="roadmap-container mt-5">
                    {/* Step 1 */}
                    <div className="roadmap-step">
                        <div className="step-number-container">
                            <div className="step-number">01</div>
                            <div className="step-pulsate"></div>
                        </div>
                        <div className="step-content">
                            <div className="step-icon"><i className="ti-comments"></i></div>
                            <h3>Discovery & Consultation</h3>
                            <p>We start by understanding your business goals, target audience, and project requirements to ensure full alignment.</p>
                        </div>
                    </div>

                    {/* Step 2 */}
                    <div className="roadmap-step alternate">
                        <div className="step-number-container">
                            <div className="step-number">02</div>
                            <div className="step-pulsate"></div>
                        </div>
                        <div className="step-content">
                            <div className="step-icon"><i className="ti-map-alt"></i></div>
                            <h3>Strategy & Planning</h3>
                            <p>We build a comprehensive roadmap, wireframes, and strategic timeline to map out the entire project life cycle.</p>
                        </div>
                    </div>

                    {/* Step 3 */}
                    <div className="roadmap-step">
                        <div className="step-number-container">
                            <div className="step-number">03</div>
                            <div className="step-pulsate"></div>
                        </div>
                        <div className="step-content">
                            <div className="step-icon"><i className="ti-desktop"></i></div>
                            <h3>Development & Execution</h3>
                            <p>Our expert team turns the strategy into reality through premium UI/UX design, robust coding, and rigorous QA.</p>
                        </div>
                    </div>

                    {/* Step 4 */}
                    <div className="roadmap-step alternate">
                        <div className="step-number-container">
                            <div className="step-number">04</div>
                            <div className="step-pulsate"></div>
                        </div>
                        <div className="step-content">
                            <div className="step-icon"><i className="ti-rocket"></i></div>
                            <h3>Launch & Scaling</h3>
                            <p>We deploy your product, optimize it for maximum performance, and provide continuous support as your business scales.</p>
                        </div>
                    </div>

                    <div className="roadmap-line"></div>
                </div>
            </div>
        </section>
    );
};

export default RoadmapSection;
