import React, { useState } from 'react';
import AdminLayout from './AdminLayout';
import { toast } from 'react-toastify';

const AdminAboutUs = () => {
    const [formData, setFormData] = useState({
        heading: 'Innovative IT Solutions for Global Growth',
        description: 'Welcome to Colorato Global Innovations, a leading IT powerhouse based in Dubai & Noida. We specialize in bespoke technology solutions that help businesses unlock their potential.',
        mission: 'To deliver high-performance tech solutions that bridge the gap between complex problems and elegant, scalable results.',
        vision: 'To be the global benchmark for digital transformation, where every business we touch becomes a leader in the digital age.',
        experience: '10+',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        toast.info('Saving changes to database...');
        setTimeout(() => {
            toast.success('About Us section updated successfully!');
        }, 1500);
    };

    return (
        <AdminLayout title="Manage About Us Section">
            <div className="admin_card card border-0 shadow-sm p-4">
                <form onSubmit={handleSubmit}>
                    <div className="row g-4">
                        <div className="col-lg-12">
                            <label className="form-label fw-bold">Main Heading</label>
                            <input 
                                type="text" 
                                name="heading" 
                                className="form-control admin_input" 
                                value={formData.heading}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="col-lg-12">
                            <label className="form-label fw-bold">Introduction Description</label>
                            <textarea 
                                name="description" 
                                className="form-control admin_input" 
                                rows="4"
                                value={formData.description}
                                onChange={handleChange}
                            ></textarea>
                        </div>
                        <div className="col-lg-6">
                            <label className="form-label fw-bold">Mission Statement</label>
                            <textarea 
                                name="mission" 
                                className="form-control admin_input" 
                                rows="3"
                                value={formData.mission}
                                onChange={handleChange}
                            ></textarea>
                        </div>
                        <div className="col-lg-6">
                            <label className="form-label fw-bold">Vision Statement</label>
                            <textarea 
                                name="vision" 
                                className="form-control admin_input" 
                                rows="3"
                                value={formData.vision}
                                onChange={handleChange}
                            ></textarea>
                        </div>
                        <div className="col-lg-6">
                            <label className="form-label fw-bold">Years of Experience</label>
                            <input 
                                type="text" 
                                name="experience" 
                                className="form-control admin_input" 
                                value={formData.experience}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="col-lg-6">
                            <label className="form-label fw-bold">Main Image</label>
                            <input 
                                type="file" 
                                name="mainImage" 
                                className="form-control admin_input" 
                                accept="image/*"
                                onChange={(e) => {
                                    const file = e.target.files[0];
                                    if (file) {
                                        setFormData({ ...formData, mainImage: file });
                                    }
                                }}
                            />
                        </div>
                        <div className="col-lg-6">
                            <label className="form-label fw-bold">Secondary Image</label>
                            <input 
                                type="file" 
                                name="secondaryImage" 
                                className="form-control admin_input" 
                                accept="image/*"
                                onChange={(e) => {
                                    const file = e.target.files[0];
                                    if (file) {
                                        setFormData({ ...formData, secondaryImage: file });
                                    }
                                }}
                            />
                        </div>
                    </div>
                    <div className="mt-5 pt-3 border-top d-flex justify-content-end gap-3">
                        <button type="button" className="btn btn-light px-4 py-2 rounded-pill fw-bold">Discard Changes</button>
                        <button type="submit" className="btn btn-primary px-5 py-2 rounded-pill fw-bold shadow">Save Changes</button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
};

export default AdminAboutUs;
