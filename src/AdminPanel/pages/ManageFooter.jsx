import React, { useEffect, useState } from 'react';
import api from '../api/api';
import { toast } from 'react-toastify';

const ManageFooter = () => {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        email: '',
        officeLocation: '',
        aboutTitle: '',
        aboutText: '',
        facebook: '',
        instagram: '',
        linkedin: '',
        twitter: '',
        mapEmbedUrl: '',
        copyrightText: ''
    });

    const fetchData = async () => {
        try {
            const { data } = await api.get('/footer-settings');
            setFormData(data);
        } catch (error) {
            toast.error('Failed to load footer settings');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            await api.put('/footer-settings', formData);
            toast.success('Footer settings updated successfully!');
        } catch (error) {
            toast.error('Failed to update footer settings');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>;
    }

    return (
        <div className="container-fluid py-4" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
            <div className="mb-4">
                <h1 className="fw-bold m-0 text-dark">Footer Management</h1>
                <p className="text-muted">Edit all components appearing in your website's footer</p>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="row g-4">
                    {/* Primary Contact Info */}
                    <div className="col-lg-6">
                        <div className="card border-0 shadow-sm rounded-4 h-100">
                            <div className="card-header bg-white border-bottom p-4">
                                <h5 className="fw-bold m-0">Contact & Location</h5>
                            </div>
                            <div className="card-body p-4">
                                <div className="mb-3">
                                    <label className="form-label small fw-bold">Support Email</label>
                                    <input 
                                        type="email" 
                                        className="form-control rounded-3" 
                                        value={formData?.email || ''} 
                                        onChange={(e) => setFormData({...formData, email: e.target.value})} 
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label small fw-bold">Office Address</label>
                                    <input 
                                        type="text" 
                                        className="form-control rounded-3" 
                                        value={formData?.officeLocation || ''} 
                                        onChange={(e) => setFormData({...formData, officeLocation: e.target.value})} 
                                    />
                                </div>
                                <div className="mb-0">
                                    <label className="form-label small fw-bold">Copyright Statement</label>
                                    <input 
                                        type="text" 
                                        className="form-control rounded-3" 
                                        value={formData?.copyrightText || ''} 
                                        onChange={(e) => setFormData({...formData, copyrightText: e.target.value})} 
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* About Section */}
                    <div className="col-lg-6">
                        <div className="card border-0 shadow-sm rounded-4 h-100">
                            <div className="card-header bg-white border-bottom p-4">
                                <h5 className="fw-bold m-0">About Column</h5>
                            </div>
                            <div className="card-body p-4">
                                <div className="mb-3">
                                    <label className="form-label small fw-bold">Column Title</label>
                                    <input 
                                        type="text" 
                                        className="form-control rounded-3" 
                                        value={formData?.aboutTitle || ''} 
                                        onChange={(e) => setFormData({...formData, aboutTitle: e.target.value})} 
                                    />
                                </div>
                                <div className="mb-0">
                                    <label className="form-label small fw-bold">Description Text</label>
                                    <textarea 
                                        className="form-control rounded-3" 
                                        rows="4" 
                                        value={formData?.aboutText || ''} 
                                        onChange={(e) => setFormData({...formData, aboutText: e.target.value})}
                                    ></textarea>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Social Media Links */}
                    <div className="col-lg-6">
                        <div className="card border-0 shadow-sm rounded-4">
                            <div className="card-header bg-white border-bottom p-4">
                                <h5 className="fw-bold m-0">Social Networks</h5>
                            </div>
                            <div className="card-body p-4">
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <label className="form-label small fw-bold"><i className="fa-brands fa-facebook me-2 text-primary"></i>Facebook URL</label>
                                        <input type="text" className="form-control rounded-3" value={formData?.facebook || ''} onChange={(e) => setFormData({...formData, facebook: e.target.value})} />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label small fw-bold"><i className="fa-brands fa-instagram me-2 text-danger"></i>Instagram URL</label>
                                        <input type="text" className="form-control rounded-3" value={formData?.instagram || ''} onChange={(e) => setFormData({...formData, instagram: e.target.value})} />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label small fw-bold"><i className="fa-brands fa-linkedin me-2 text-primary"></i>LinkedIn URL</label>
                                        <input type="text" className="form-control rounded-3" value={formData?.linkedin || ''} onChange={(e) => setFormData({...formData, linkedin: e.target.value})} />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label small fw-bold"><i className="fa-brands fa-twitter me-2 text-info"></i>Twitter URL</label>
                                        <input type="text" className="form-control rounded-3" value={formData?.twitter || ''} onChange={(e) => setFormData({...formData, twitter: e.target.value})} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Google Map Embed */}
                    <div className="col-lg-6">
                        <div className="card border-0 shadow-sm rounded-4">
                            <div className="card-header bg-white border-bottom p-4">
                                <h5 className="fw-bold m-0">Map Integration</h5>
                            </div>
                            <div className="card-body p-4">
                                <label className="form-label small fw-bold">Google Maps Embed URL</label>
                                <textarea 
                                    className="form-control rounded-3 font-monospace" 
                                    rows="3" 
                                    style={{ fontSize: '12px' }}
                                    value={formData?.mapEmbedUrl || ''} 
                                    onChange={(e) => setFormData({...formData, mapEmbedUrl: e.target.value})}
                                    placeholder="Paste the 'src' link from a Google Maps iframe embed"
                                ></textarea>
                                <div className="form-text small">How: Google Maps → Share → Embed map → Copy only the URL inside src="..."</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-4 text-end">
                    <button type="submit" className="btn btn-primary rounded-pill px-5 py-3 fw-bold shadow" disabled={saving}>
                        {saving ? <><span className="spinner-border spinner-border-sm me-2"></span> Saving...</> : 'Update Footer Settings'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ManageFooter;
