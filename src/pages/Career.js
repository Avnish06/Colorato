import React, { useState } from 'react';
import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';
import Scrollbar from '../components/scrollbar/scrollbar';
import PageTitle from '../components/pagetitle/PageTitle';
import axios from 'axios';
import { toast } from 'react-toastify';

const CareersPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    jobPosition: 'General Application',
    message: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/career', formData);
      toast.success('Application submitted successfully!');
      setFormData({
        name: '',
        email: '',
        phone: '',
        jobPosition: 'General Application',
        message: '',
      });
    } catch (error) {
      toast.error('Failed to submit application. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const openForm = (pos) => {
    setFormData(prev => ({ ...prev, jobPosition: pos }));
    const formElement = document.getElementById('application-form');
    if (formElement) {
        window.scrollTo({
            top: formElement.offsetTop - 100,
            behavior: 'smooth'
        });
    }
  };

  return (
    <div className="career_theme_dark min-vh-100">
      <Header />
      <main className="page_content">
        <PageTitle pageTitle="Careers" pagesub="Join Our Team" pageTop="Work with Us" />

        {/* Hero Section */}
        <section className="hero_section py-5">
          <div className="container py-lg-5">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <div className="hiring_badge mb-4">
                  <span className="dot"></span> We're actively hiring
                </div>
                <h1 className="hero_title fw-black mb-4">
                  Build Your Future <br />
                  <span className="text_white">With Colorato</span>
                </h1>
                <p className="hero_desc text_white_80 mb-5">
                  Join a forward-thinking team of innovators. We're looking for passionate individuals to help us build the next generation of digital solutions.
                </p>
                <div className="hero_stats d-flex flex-wrap gap-4">
                  <div className="stat_item">
                    <div className="icon_box"><i className="fa-solid fa-earth-americas"></i></div>
                    <div className="stat_info">
                      <span className="fw-bold d-block text-white">Remote First</span>
                      <small className="text_white_60">Work from anywhere</small>
                    </div>
                  </div>
                  <div className="stat_item">
                    <div className="icon_box"><i className="fa-solid fa-clock"></i></div>
                    <div className="stat_info">
                      <span className="fw-bold d-block text-white">Full Flexibility</span>
                      <small className="text_white_60">Your time, your way</small>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="hero_image_wrapper">
                  <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000" alt="Team" className="hero_img shadow-2xl" />
                  <div className="image_overlay_card">
                    <div className="d-flex align-items-center gap-3">
                      <div className="projects_count">50+</div>
                      <div className="projects_text">Global Projects <br /> Successfully Delivered</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Job Openings Section */}
        <section className="jobs_section py-5">
          <div className="container">
            <div className="section_header text-center mb-5">
              <h2 className="section_title text-white">Current Openings</h2>
              <div className="title_line mx-auto"></div>
            </div>
            <div className="row g-4">
              {[
                { title: 'Senior Backend Developer', loc: 'Remote', type: 'Full-Time', icon: 'fa-server', color: '#3b82f6' },
                { title: 'Full Stack Engineer', loc: 'Remote', type: 'Full-Time', icon: 'fa-code', color: '#10b981' },
                { title: 'UI/UX Designer', loc: 'Remote', type: 'Part-Time', icon: 'fa-pen-nib', color: '#f59e0b' },
                { title: 'Program Manager', loc: 'Hybrid', type: 'Full-Time', icon: 'fa-briefcase', color: '#8b5cf6' }
              ].map((job, i) => (
                <div className="col-md-6 col-lg-3" key={i}>
                  <div className="premium_job_card">
                    <div className="card_icon" style={{ backgroundColor: `${job.color}20`, color: job.color }}>
                      <i className={`fa-solid ${job.icon}`}></i>
                    </div>
                    <h5 className="job_title text-white mb-3">{job.title}</h5>
                    <div className="job_meta mb-4">
                      <span className="meta_tag">{job.loc}</span>
                      <span className="meta_tag">{job.type}</span>
                    </div>
                    <button onClick={() => openForm(job.title)} className="apply_btn_v2">Apply Now</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Form Section */}
        <section className="form_section py-5" id="application-form">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-8">
                <div className="modern_form_card">
                  <div className="form_header text-center mb-5">
                    <h3 className="text-white fw-bold">Ready to take the next step?</h3>
                    <p className="text_white_60">Submit your application today</p>
                  </div>

                  <form onSubmit={handleSubmit}>
                    <div className="row g-4">
                      <div className="col-sm-6">
                        <label className="form_label">Full Name</label>
                        <input type="text" name="name" className="modern_input" value={formData.name} onChange={handleChange} required placeholder="Full Name" />
                      </div>
                      <div className="col-sm-6">
                        <label className="form_label">Email Address</label>
                        <input type="email" name="email" className="modern_input" value={formData.email} onChange={handleChange} required placeholder="Email" />
                      </div>
                      <div className="col-sm-6">
                        <label className="form_label">Phone Number</label>
                        <input type="text" name="phone" className="modern_input" value={formData.phone} onChange={handleChange} required placeholder="+91" />
                      </div>
                      <div className="col-sm-6">
                        <label className="form_label">Target Position</label>
                        <select name="jobPosition" className="modern_select" value={formData.jobPosition} onChange={handleChange}>
                          <option>Senior Backend Developer</option>
                          <option>Full Stack Engineer</option>
                          <option>UI/UX Designer</option>
                          <option>Program Manager</option>
                          <option>General Application</option>
                        </select>
                      </div>
                      <div className="col-12">
                        <label className="form_label">Message / Cover Letter</label>
                        <textarea name="message" className="modern_textarea" rows="4" value={formData.message} onChange={handleChange} placeholder="Tell us about yourself..."></textarea>
                      </div>
                      <div className="col-12 mt-5">
                        <button type="submit" disabled={loading} className="submit_btn_blue">
                          {loading ? 'Processing...' : 'Submit Application'}
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Scrollbar />

      <style jsx>{`
        /* Theme Variables and Core Styles */
        .career_theme_dark {
          background-color: #0b1120;
          color: #ffffff;
          font-family: 'Inter', sans-serif;
        }

        .text_white { color: #ffffff !important; }
        .text_white_80 { color: rgba(255, 255, 255, 0.8) !important; }
        .text_white_60 { color: rgba(255, 255, 255, 0.6) !important; }

        /* Hero Styles */
        .hero_section {
          background: radial-gradient(circle at 10% 20%, rgba(59, 130, 246, 0.1) 0%, transparent 40%),
                      radial-gradient(circle at 90% 80%, rgba(139, 92, 246, 0.1) 0%, transparent 40%);
        }

        .hiring_badge {
          display: inline-flex;
          align-items: center;
          background: rgba(59, 130, 246, 0.1);
          border: 1px solid rgba(59, 130, 246, 0.3);
          color: #60a5fa;
          padding: 8px 16px;
          border-radius: 100px;
          font-size: 14px;
          font-weight: 600;
        }

        .hiring_badge .dot {
          width: 8px;
          height: 8px;
          background: #3b82f6;
          border-radius: 50%;
          margin-right: 10px;
          box-shadow: 0 0 10px #3b82f6;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.7); }
          70% { transform: scale(1); box-shadow: 0 0 0 10px rgba(59, 130, 246, 0); }
          100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
        }

        .hero_title {
          font-size: clamp(2.5rem, 5vw, 4rem);
          line-height: 1.1;
          letter-spacing: -2px;
          color: #3b82f6; /* Contrasting main color */
        }

        .hero_desc {
          max-width: 500px;
          font-size: 18px;
          line-height: 1.6;
        }

        .stat_item {
          display: flex;
          align-items: center;
          gap: 15px;
          background: rgba(255, 255, 255, 0.03);
          padding: 12px 20px;
          border-radius: 16px;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .icon_box {
          width: 45px;
          height: 45px;
          background: #3b82f6;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          font-size: 20px;
          color: white;
        }

        /* Image Styles */
        .hero_image_wrapper {
          position: relative;
          padding: 20px;
        }

        .hero_img {
          width: 100%;
          border-radius: 30px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .image_overlay_card {
          position: absolute;
          bottom: 40px;
          left: -20px;
          background: rgba(30, 41, 59, 0.8);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 20px 30px;
          border-radius: 24px;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
        }

        .projects_count { font-size: 32px; font-weight: 800; color: #3b82f6; }
        .projects_text { font-size: 14px; font-weight: 600; line-height: 1.4; color: white; }

        /* Job Card Styles */
        .title_line { width: 60px; height: 4px; background: #3b82f6; border-radius: 10px; margin-top: 15px; }

        .premium_job_card {
          background: #1e293b; /* High contrast dark blue */
          border: 1px solid rgba(255, 255, 255, 0.05);
          padding: 35px 30px;
          border-radius: 30px;
          text-align: center;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          height: 100%;
          display: flex;
          flex-direction: column;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }

        .premium_job_card:hover {
          transform: translateY(-10px);
          background: #273549;
          border-color: #3b82f6;
          box-shadow: 0 20px 40px rgba(59, 130, 246, 0.15);
        }

        .card_icon {
          width: 70px;
          height: 70px;
          margin: 0 auto 25px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 24px;
          font-size: 28px;
        }

        .job_title { font-size: 20px; font-weight: 700; }

        .job_meta { display: flex; justify-content: center; gap: 10px; }
        .meta_tag {
          background: rgba(255, 255, 255, 0.05);
          color: rgba(255, 255, 255, 0.7);
          padding: 6px 14px;
          border-radius: 100px;
          font-size: 12px;
          font-weight: 500;
        }

        .apply_btn_v2 {
          margin-top: auto;
          background: white;
          color: #0f172a;
          border: none;
          padding: 12px 25px;
          border-radius: 16px;
          font-weight: 700;
          transition: all 0.3s;
          width: 100%;
        }

        .premium_job_card:hover .apply_btn_v2 {
          background: #3b82f6;
          color: white;
          box-shadow: 0 10px 20px rgba(59, 130, 246, 0.3);
        }

        /* Modern Form Styles */
        .modern_form_card {
          background: #1e293b;
          border: 1px solid rgba(255, 255, 255, 0.05);
          padding: 60px;
          border-radius: 40px;
          box-shadow: 0 40px 100px rgba(0, 0, 0, 0.3);
        }

        .form_label {
          display: block;
          margin-bottom: 10px;
          font-weight: 600;
          font-size: 14px;
          color: rgba(255, 255, 255, 0.9);
        }

        .modern_input, .modern_select, .modern_textarea {
          width: 100%;
          background: rgba(15, 23, 42, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: white;
          padding: 16px 20px;
          border-radius: 16px;
          transition: all 0.3s;
          outline: none;
        }

        .modern_input:focus, .modern_select:focus, .modern_textarea:focus {
          border-color: #3b82f6;
          background: rgba(15, 23, 42, 0.9);
          box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1);
        }

        .modern_select option { background: #1e293b; color: white; }

        .submit_btn_blue {
          width: 100%;
          background: #3b82f6;
          color: white;
          border: none;
          padding: 20px;
          border-radius: 18px;
          font-size: 18px;
          font-weight: 800;
          transition: all 0.3s;
          box-shadow: 0 15px 30px rgba(59, 130, 246, 0.3);
        }

        .submit_btn_blue:hover {
          background: #2563eb;
          transform: translateY(-3px);
          box-shadow: 0 20px 40px rgba(59, 130, 246, 0.4);
        }

        .submit_btn_blue:disabled { opacity: 0.7; cursor: not-allowed; }

        /* Responsive Fixes */
        @media (max-width: 768px) {
          .modern_form_card { padding: 30px; }
          .hero_title { font-size: 32px; }
        }
      `}</style>
    </div>
  );
};

export default CareersPage;
