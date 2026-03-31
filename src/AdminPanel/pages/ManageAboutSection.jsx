import React, { useEffect, useState } from 'react';
import api from '../api/api';
import { toast } from 'react-toastify';

const ManageAboutSection = () => {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        badge: 'We are Colorato',
        title: 'Transforming Vision into Digital Reality',
        titleHighlight: 'Digital Reality',
        description: '',
        bulletPoints: ['', '', ''],
        buttonText: 'Get Started',
        buttonLink: '/pricing',
        mainImage: '',
        secondaryImage: ''
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const { data } = await api.get('/about-section');
            setFormData({
                badge: data.badge || 'We are Colorato',
                title: data.title || 'Transforming Vision into Digital Reality',
                titleHighlight: data.titleHighlight || 'Digital Reality',
                description: data.description || '',
                bulletPoints: data.bulletPoints && data.bulletPoints.length > 0
                    ? data.bulletPoints
                    : ['', '', ''],
                buttonText: data.buttonText || 'Get Started',
                buttonLink: data.buttonLink || '/pricing',
                mainImage: data.mainImage || '',
                secondaryImage: data.secondaryImage || ''
            });
        } catch (error) {
            toast.error('Failed to load about section data');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            const payload = {
                ...formData,
                bulletPoints: formData.bulletPoints.filter(bp => bp.trim() !== '')
            };
            await api.put('/about-section', payload);
            toast.success('About section updated successfully!');
        } catch (error) {
            toast.error('Failed to update about section');
        } finally {
            setSaving(false);
        }
    };

    const handleBulletChange = (index, value) => {
        const updated = [...formData.bulletPoints];
        updated[index] = value;
        setFormData({ ...formData, bulletPoints: updated });
    };

    const addBulletPoint = () => {
        setFormData({ ...formData, bulletPoints: [...formData.bulletPoints, ''] });
    };

    const removeBulletPoint = (index) => {
        const updated = formData.bulletPoints.filter((_, i) => i !== index);
        setFormData({ ...formData, bulletPoints: updated });
    };

    if (loading) {
        return (
            <div className="text-center py-5">
                <div className="spinner-border text-primary"></div>
                <p className="mt-3 text-muted">Loading about section...</p>
            </div>
        );
    }

    return (
        <div className="container-fluid py-4" style={{ backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h1 className="fw-bold m-0 text-dark">About Section</h1>
                    <p className="text-muted">Edit the content that appears just below the header on the landing page</p>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="row g-4">
                    {/* Left: Live Preview */}
                    <div className="col-lg-5">
                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden sticky-top" style={{ top: '80px' }}>
                            <div className="card-header bg-dark text-white p-3 d-flex align-items-center gap-2">
                                <i className="fa-solid fa-eye"></i>
                                <span className="fw-bold small">Live Preview</span>
                            </div>
                            <div className="card-body p-4" style={{ background: 'linear-gradient(135deg, #0a1628 0%, #0f2240 100%)', color: '#fff', minHeight: '400px' }}>
                                {/* Badge */}
                                <div className="mb-3">
                                    <span className="badge rounded-pill px-3 py-2" style={{ background: 'rgba(255,120,50,0.15)', color: '#ff7832', border: '1px solid rgba(255,120,50,0.3)', fontSize: '12px' }}>
                                        <span role="img" aria-label="emoji">😃</span> {formData.badge || 'We are Colorato'}
                                    </span>
                                </div>

                                {/* Title */}
                                <h4 className="fw-bold mb-3" style={{ lineHeight: 1.3 }}>
                                    {formData.title ? (
                                        <>
                                            {formData.title.replace(formData.titleHighlight, '').trim()}{' '}
                                            <span style={{ color: '#ff7832' }}>{formData.titleHighlight}</span>
                                        </>
                                    ) : 'Your Title Here'}
                                </h4>

                                {/* Description */}
                                <p className="small opacity-75 mb-3" style={{ lineHeight: 1.7, fontSize: '13px' }}>
                                    {formData.description || 'Your description will appear here...'}
                                </p>

                                {/* Bullet points */}
                                <ul className="list-unstyled mb-3">
                                    {formData.bulletPoints.filter(bp => bp.trim()).map((bp, i) => (
                                        <li key={i} className="mb-2 d-flex align-items-center gap-2" style={{ fontSize: '13px' }}>
                                            <i className="fa-solid fa-circle-check" style={{ color: '#ff7832', fontSize: '12px' }}></i>
                                            {bp}
                                        </li>
                                    ))}
                                </ul>

                                {/* Button */}
                                <button type="button" className="btn btn-sm rounded-pill px-4 py-2 fw-bold" style={{ background: '#ff7832', color: '#fff', border: 'none', fontSize: '13px' }}>
                                    {formData.buttonText || 'Get Started'}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Right: Edit Form */}
                    <div className="col-lg-7">
                        {/* Badge & Button */}
                        <div className="card border-0 shadow-sm rounded-4 mb-4">
                            <div className="card-header bg-white border-bottom p-4">
                                <h5 className="fw-bold m-0 d-flex align-items-center gap-2">
                                    <i className="fa-solid fa-tag text-primary"></i> Badge & Button
                                </h5>
                            </div>
                            <div className="card-body p-4">
                                <div className="row g-3">
                                    <div className="col-12">
                                        <label className="form-label small fw-bold">Badge Text</label>
                                        <input type="text" className="form-control rounded-3" value={formData.badge} onChange={(e) => setFormData({...formData, badge: e.target.value})} placeholder="We are Colorato" />
                                        <div className="form-text">The small tag above the title (e.g. "We are Colorato")</div>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label small fw-bold">Button Text</label>
                                        <input type="text" className="form-control rounded-3" value={formData.buttonText} onChange={(e) => setFormData({...formData, buttonText: e.target.value})} placeholder="Get Started" />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label small fw-bold">Button Link</label>
                                        <input type="text" className="form-control rounded-3" value={formData.buttonLink} onChange={(e) => setFormData({...formData, buttonLink: e.target.value})} placeholder="/pricing" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Title Section */}
                        <div className="card border-0 shadow-sm rounded-4 mb-4">
                            <div className="card-header bg-white border-bottom p-4">
                                <h5 className="fw-bold m-0 d-flex align-items-center gap-2">
                                    <i className="fa-solid fa-heading text-primary"></i> Title & Description
                                </h5>
                            </div>
                            <div className="card-body p-4">
                                <div className="row g-3">
                                    <div className="col-md-8">
                                        <label className="form-label small fw-bold">Main Title</label>
                                        <input type="text" className="form-control rounded-3" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} placeholder="Transforming Vision into Digital Reality" />
                                    </div>
                                    <div className="col-md-4">
                                        <label className="form-label small fw-bold">Highlighted Words</label>
                                        <input type="text" className="form-control rounded-3" value={formData.titleHighlight} onChange={(e) => setFormData({...formData, titleHighlight: e.target.value})} placeholder="Digital Reality" />
                                        <div className="form-text">This part appears in orange</div>
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label small fw-bold">Description</label>
                                        <textarea className="form-control rounded-3" rows="5" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} placeholder="Write the description paragraph here..."></textarea>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Bullet Points */}
                        <div className="card border-0 shadow-sm rounded-4 mb-4">
                            <div className="card-header bg-white border-bottom p-4 d-flex justify-content-between align-items-center">
                                <h5 className="fw-bold m-0 d-flex align-items-center gap-2">
                                    <i className="fa-solid fa-list-check text-primary"></i> Bullet Points
                                </h5>
                                <button type="button" className="btn btn-sm btn-outline-primary rounded-pill px-3" onClick={addBulletPoint}>
                                    <i className="fa-solid fa-plus me-1"></i> Add Point
                                </button>
                            </div>
                            <div className="card-body p-4">
                                {formData.bulletPoints.map((bp, index) => (
                                    <div key={index} className="d-flex align-items-center gap-2 mb-3">
                                        <span className="badge bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center" style={{ width: '30px', height: '30px', minWidth: '30px' }}>
                                            {index + 1}
                                        </span>
                                        <input
                                            type="text"
                                            className="form-control rounded-3"
                                            value={bp}
                                            onChange={(e) => handleBulletChange(index, e.target.value)}
                                            placeholder={`Bullet point ${index + 1}`}
                                        />
                                        {formData.bulletPoints.length > 1 && (
                                            <button type="button" className="btn btn-sm btn-outline-danger rounded-circle" style={{ width: '36px', height: '36px', minWidth: '36px' }} onClick={() => removeBulletPoint(index)}>
                                                <i className="fa-solid fa-xmark"></i>
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Images */}
                        <div className="card border-0 shadow-sm rounded-4 mb-4">
                            <div className="card-header bg-white border-bottom p-4">
                                <h5 className="fw-bold m-0 d-flex align-items-center gap-2">
                                    <i className="fa-solid fa-images text-primary"></i> Images
                                </h5>
                            </div>
                            <div className="card-body p-4">
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <label className="form-label small fw-bold">Main Image URL</label>
                                        <input type="text" className="form-control rounded-3" value={formData.mainImage} onChange={(e) => setFormData({...formData, mainImage: e.target.value})} placeholder="https://example.com/main.jpg" />
                                        {formData.mainImage && (
                                            <img src={formData.mainImage} alt="Main preview" className="mt-2 rounded-3 w-100" style={{ maxHeight: '120px', objectFit: 'cover' }} />
                                        )}
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label small fw-bold">Secondary Image URL</label>
                                        <input type="text" className="form-control rounded-3" value={formData.secondaryImage} onChange={(e) => setFormData({...formData, secondaryImage: e.target.value})} placeholder="https://example.com/secondary.jpg" />
                                        {formData.secondaryImage && (
                                            <img src={formData.secondaryImage} alt="Secondary preview" className="mt-2 rounded-3 w-100" style={{ maxHeight: '120px', objectFit: 'cover' }} />
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Save Button */}
                        <button type="submit" className="btn btn-primary btn-lg rounded-pill px-5 py-3 shadow w-100 fw-bold" disabled={saving}>
                            {saving ? (
                                <>
                                    <span className="spinner-border spinner-border-sm me-2"></span>
                                    Saving Changes...
                                </>
                            ) : (
                                <>
                                    <i className="fa-solid fa-floppy-disk me-2"></i>
                                    Save All Changes
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default ManageAboutSection;
