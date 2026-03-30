import React from 'react';

const VisionMission = () => {
    return (
        <section id="vision" className="vision_mission_section section_space bg-white">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6">
                        <div className="about_image_vid_box position-relative pe-lg-5">
                            <div className="image_1">
                                <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80" alt="Indian Vision" className="rounded-4 shadow-lg w-100 object-fit-cover" />
                            </div>
                            {/* Removed the 10+ years badge as it's an unwilling box */}
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="ps-lg-4 mt-5 mt-lg-0">
                            <div className="heading_block">
                                <div className="heading_focus_text">
                                    <span className="badge bg-primary-subtle text-primary border border-primary-subtle px-3 py-2 rounded-pill uppercase tracking-widest fw-bold small">Our Purpose</span>
                                </div>
                                <h2 className="heading_text mb-4 display-5 fw-bold">
                                    Driving the Future of <span className="text-primary">Digital Innovation</span>
                                </h2>
                                <p className="heading_description fs-5 text-muted mb-5">
                                    At Hatbaliya Technologies, we don't just build software; we craft digital experiences that empower Indian and global businesses to scale, innovate, and lead in their industries.
                                </p>
                            </div>

                            <div className="mission_vision_boxes grid gap-4">
                                <div className="purpose_card d-flex align-items-start gap-4 p-4 rounded-4 transition-all hover-bg-light border border-transparent hover-border-light shadow-sm mb-4">
                                    <div className="icon_box bg-primary bg-opacity-10 text-primary p-3 rounded-3 flex-shrink-0">
                                        <i className="fa-solid fa-bullseye fa-2x"></i>
                                    </div>
                                    <div className="content">
                                        <h4 className="fw-bold mb-2">Our Mission</h4>
                                        <p className="text-muted mb-0">To deliver high-performance tech solutions that bridge the gap between complex problems and elegant, scalable results.</p>
                                    </div>
                                </div>

                                <div className="purpose_card d-flex align-items-start gap-4 p-4 rounded-4 transition-all hover-bg-light border border-transparent hover-border-light shadow-sm">
                                    <div className="icon_box bg-success bg-opacity-10 text-success p-3 rounded-3 flex-shrink-0">
                                        <i className="fa-solid fa-eye fa-2x"></i>
                                    </div>
                                    <div className="content">
                                        <h4 className="fw-bold mb-2">Our Vision</h4>
                                        <p className="text-muted mb-0">To be the global benchmark for digital transformation, where every business we touch becomes a leader in the digital age.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VisionMission;
