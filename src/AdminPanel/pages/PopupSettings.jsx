import React, { useState, useEffect } from 'react';
import api from '../api/api';
import { toast } from 'react-toastify';

const PopupSettings = () => {
    const [popupData, setPopupData] = useState({
        isActive: false,
        title: '',
        description: '',
        image: '',
        link: ''
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const { data } = await api.get('/settings');
                if (data && data.popup) {
                    setPopupData({
                        isActive: data.popup.isActive || false,
                        title: data.popup.title || '',
                        description: data.popup.description || '',
                        image: data.popup.image || '',
                        link: data.popup.link || '/contact'
                    });
                }
            } catch (error) {
                toast.error('Failed to load popup settings');
            } finally {
                setLoading(false);
            }
        };
        fetchSettings();
    }, []);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setPopupData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            await api.put('/settings', { popup: popupData });
            toast.success('Popup settings updated successfully');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to update settings');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ height: '60vh' }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="container-fluid py-4">
            <div className="row mb-4">
                <div className="col-12">
                    <h1 className="fw-bold text-dark mb-1">Popup Settings</h1>
                    <p className="text-muted">Manage the promotional popup shown on the homepage</p>
                </div>
            </div>

            <div className="row">
                <div className="col-lg-8">
                    <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                        <div className="card-header bg-white border-bottom p-4">
                            <h5 className="fw-bold m-0 d-flex align-items-center">
                                <i className="fa-solid fa-window-restore text-primary me-3"></i>
                                Popup Configuration
                            </h5>
                        </div>
                        <div className="card-body p-4">
                            <form onSubmit={handleSubmit}>
                                <div className="form-check form-switch mb-4 p-0 d-flex align-items-center">
                                    <div className="ms-0">
                                        <input 
                                            className="form-check-input ms-0" 
                                            type="checkbox" 
                                            id="isActive" 
                                            name="isActive"
                                            checked={popupData.isActive}
                                            onChange={handleChange}
                                            style={{ width: '3em', height: '1.5em', cursor: 'pointer' }}
                                        />
                                    </div>
                                    <label className="form-check-label fw-bold ms-3" htmlFor="isActive">
                                        Enable Homepage Popup
                                    </label>
                                </div>

                                <div className={!popupData.isActive ? 'opacity-50' : ''} style={{ transition: 'opacity 0.3s' }}>
                                    <div className="mb-4">
                                        <label className="form-label small fw-bold text-uppercase text-muted">Popup Title</label>
                                        <input 
                                            type="text" 
                                            className="form-control form-control-lg rounded-3 border-light-subtle shadow-none bg-light bg-opacity-50" 
                                            name="title"
                                            value={popupData.title}
                                            onChange={handleChange}
                                            placeholder="e.g. Special Holiday Offer!"
                                            disabled={!popupData.isActive}
                                        />
                                    </div>

                                    <div className="mb-4">
                                        <label className="form-label small fw-bold text-uppercase text-muted">Description</label>
                                        <textarea 
                                            className="form-control rounded-3 border-light-subtle shadow-none bg-light bg-opacity-50" 
                                            rows="4" 
                                            name="description"
                                            value={popupData.description}
                                            onChange={handleChange}
                                            placeholder="Tell your visitors about your promotion..."
                                            disabled={!popupData.isActive}
                                        ></textarea>
                                    </div>

                                    <div className="row g-4 mb-4">
                                        <div className="col-md-6">
                                            <label className="form-label small fw-bold text-uppercase text-muted">Main Image URL</label>
                                            <div className="input-group">
                                                <span className="input-group-text bg-white border-light-subtle"><i className="fa-solid fa-image text-muted"></i></span>
                                                <input 
                                                    type="text" 
                                                    className="form-control rounded-end-3 border-light-subtle shadow-none bg-light bg-opacity-50" 
                                                    name="image"
                                                    value={popupData.image}
                                                    onChange={handleChange}
                                                    placeholder="https://..."
                                                    disabled={!popupData.isActive}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label small fw-bold text-uppercase text-muted">Button Action Link</label>
                                            <div className="input-group">
                                                <span className="input-group-text bg-white border-light-subtle"><i className="fa-solid fa-link text-muted"></i></span>
                                                <input 
                                                    type="text" 
                                                    className="form-control rounded-end-3 border-light-subtle shadow-none bg-light bg-opacity-50" 
                                                    name="link"
                                                    value={popupData.link}
                                                    onChange={handleChange}
                                                    placeholder="/services or https://..."
                                                    disabled={!popupData.isActive}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="d-flex justify-content-end gap-2 pt-4 border-top mt-4">
                                    <button 
                                        type="submit" 
                                        className="btn btn-primary rounded-pill px-5 py-2 fw-bold shadow-sm d-flex align-items-center"
                                        disabled={saving}
                                    >
                                        {saving ? (
                                            <>
                                                <span className="spinner-border spinner-border-sm me-2"></span> Saving...
                                            </>
                                        ) : (
                                            <>
                                                <i className="fa-solid fa-save me-2"></i> Save Changes
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>

                <div className="col-lg-4 mt-4 mt-lg-0">
                    <div className="card border-0 shadow-sm rounded-4 p-4 sticky-top" style={{ top: '100px', zIndex: 10 }}>
                        <h5 className="fw-bold mb-4">Preview</h5>
                        {popupData.isActive ? (
                            <div className="border rounded-4 overflow-hidden bg-white shadow-sm">
                                {popupData.image && (
                                    <img src={popupData.image} alt="Preview" className="img-fluid w-100" style={{ height: '140px', objectFit: 'cover' }} />
                                )}
                                <div className="p-3 text-center">
                                    <h6 className="fw-bold mb-1">{popupData.title || 'Your Title Here'}</h6>
                                    <p className="text-muted x-small mb-3" style={{ fontSize: '12px' }}>{popupData.description || 'Your description will appear here...'}</p>
                                    <button className="btn btn-primary btn-sm rounded-pill px-4 w-100 shadow-sm btn-disabled" disabled>
                                        Learn More
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="text-center py-5 bg-light rounded-4 border border-dashed">
                                <i className="fa-solid fa-eye-slash text-muted mb-2 fa-2x"></i>
                                <p className="text-muted small mb-0">Popup is currently disabled.<br/>Enable it to see a preview.</p>
                            </div>
                        )}
                        
                        <div className="mt-4 p-3 bg-primary bg-opacity-10 rounded-3">
                            <h6 className="fw-bold text-primary small mb-2"><i className="fa-solid fa-circle-info me-2"></i> Quick Tip</h6>
                            <p className="small text-muted mb-0" style={{ fontSize: '11px' }}>
                                Use high-quality landscape images for the best visual appeal. Links can be internal paths like <code>/contact</code> or external URLs.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PopupSettings;
