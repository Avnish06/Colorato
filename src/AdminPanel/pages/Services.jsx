import React, { useEffect, useState } from 'react';
import api from '../api/api';
import { toast } from 'react-toastify';

const Services = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [selectedId, setSelectedId] = useState(null);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        longDescription: '',
        price: '',
        icon: 'fa-laptop-code',
        category: 'Development',
        features: '',
        isActive: true,
        stats: '',
        statsLabel: '',
        tags: '',
        slug: ''
    });

    const fetchServices = async () => {
        try {
            const { data } = await api.get('/services');
            setServices(data);
        } catch (error) {
            toast.error('Failed to fetch services');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchServices();
    }, []);

    const resetForm = () => {
        setFormData({
            title: '',
            description: '',
            longDescription: '',
            price: '',
            icon: 'fa-laptop-code',
            category: 'Development',
            features: '',
            isActive: true,
            stats: '',
            statsLabel: '',
            tags: '',
            slug: ''
        });
        setEditMode(false);
        setSelectedId(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = {
            ...formData,
            features: formData.features.split(',').map(f => f.trim()).filter(f => f),
            tags: formData.tags.split(',').map(t => t.trim()).filter(t => t)
        };

        try {
            if (editMode) {
                await api.put(`/services/${selectedId}`, payload);
                toast.success('Service updated successfully');
            } else {
                await api.post('/services', payload);
                toast.success('Service created successfully');
            }
            setShowModal(false);
            resetForm();
            fetchServices();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Operation failed');
        }
    };

    const handleEdit = (service) => {
        setFormData({
            title: service.title || '',
            description: service.description || '',
            longDescription: service.longDescription || '',
            price: service.price || '',
            icon: service.icon || 'fa-laptop-code',
            category: service.category || 'Development',
            features: service.features ? service.features.join(', ') : '',
            isActive: service.isActive !== undefined ? service.isActive : true,
            stats: service.stats || '',
            statsLabel: service.statsLabel || '',
            tags: service.tags ? service.tags.join(', ') : '',
            slug: service.slug || ''
        });
        setSelectedId(service._id);
        setEditMode(true);
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this service?')) {
            try {
                await api.delete(`/services/${id}`);
                toast.success('Service deleted');
                fetchServices();
            } catch (error) {
                toast.error('Delete failed');
            }
        }
    };

    return (
        <div className="container-fluid py-4" style={{ backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h1 className="fw-bold m-0 text-dark">Services Management</h1>
                    <p className="text-muted">Manage all your agency offerings from one place</p>
                </div>
                <button className="btn btn-primary rounded-pill px-4 py-2 shadow-sm" onClick={() => { resetForm(); setShowModal(true); }}>
                    <i className="fa-solid fa-plus me-2"></i> Add New Service
                </button>
            </div>

            {loading ? (
                <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>
            ) : (
                <div className="row g-4">
                    {services.map((service) => (
                        <div className="col-md-6 col-lg-4" key={service._id}>
                            <div className="card h-100 border-0 shadow-sm rounded-4 transition-all">
                                <div className="card-body p-4 d-flex flex-column">
                                    <div className="d-flex justify-content-between align-items-start mb-3">
                                        <div className="icon_box bg-primary bg-opacity-10 text-primary p-3 rounded-4">
                                            <i className={`fa-solid ${service.icon} fa-2x`}></i>
                                        </div>
                                        <div className="dropdown">
                                            <button className="btn btn-link text-muted p-0" data-bs-toggle="dropdown">
                                                <i className="fa-solid fa-ellipsis-vertical"></i>
                                            </button>
                                            <ul className="dropdown-menu dropdown-menu-end shadow border-0 p-2">
                                                <li><button className="dropdown-item rounded-2" onClick={() => handleEdit(service)}><i className="fa-solid fa-pen-to-square me-2"></i> Edit</button></li>
                                                <li><hr className="dropdown-divider" /></li>
                                                <li><button className="dropdown-item rounded-2 text-danger" onClick={() => handleDelete(service._id)}><i className="fa-solid fa-trash-can me-2"></i> Delete</button></li>
                                            </ul>
                                        </div>
                                    </div>
                                    <h5 className="fw-bold mb-2 text-dark">{service.title}</h5>
                                    <p className="text-muted small mb-3 flex-grow-1">{service.description}</p>
                                    
                                    <div className="mb-3">
                                        {service.tags && service.tags.slice(0, 3).map((tag, i) => (
                                            <span key={i} className="badge bg-secondary bg-opacity-10 text-secondary border-0 me-1 small">{tag}</span>
                                        ))}
                                    </div>

                                    <div className="d-flex justify-content-between align-items-center mt-3 pt-3 border-top">
                                        <div>
                                            <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-3">{service.category}</span>
                                            {!service.isActive && <span className="ms-2 badge bg-danger rounded-pill">Inactive</span>}
                                        </div>
                                        <span className="fw-bold text-dark h5 m-0">₹{service.price}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                    {services.length === 0 && (
                        <div className="col-12 text-center py-5">
                            <div className="bg-white p-5 rounded-4 shadow-sm">
                                <i className="fa-solid fa-folder-open fa-3x text-muted mb-3"></i>
                                <h4>No Services Found</h4>
                                <p className="text-muted">Start by adding your first service offering.</p>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Modal */}
            {showModal && (
                <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 1050 }}>
                    <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
                        <div className="modal-content border-0 rounded-4 shadow-lg overflow-hidden">
                            <div className="modal-header bg-primary text-white p-4">
                                <h5 className="modal-title fw-bold m-0">{editMode ? 'Edit Service' : 'Create New Service'}</h5>
                                <button type="button" className="btn-close btn-close-white" onClick={() => setShowModal(false)}></button>
                            </div>
                            <form onSubmit={handleSubmit}>
                                <div className="modal-body p-4">
                                    <div className="row g-3">
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label small fw-bold">Service Title</label>
                                            <input type="text" className="form-control rounded-3" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required placeholder="e.g. Custom Web Development" />
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label small fw-bold">URL Slug (unique)</label>
                                            <input type="text" className="form-control rounded-3" value={formData.slug} onChange={(e) => setFormData({...formData, slug: e.target.value})} placeholder="e.g. web-dev" />
                                        </div>
                                        
                                        <div className="col-12 mb-3">
                                            <label className="form-label small fw-bold">Short Description (for Listing Card)</label>
                                            <textarea className="form-control rounded-3" rows="2" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required placeholder="Enter a brief summary..."></textarea>
                                        </div>

                                        <div className="col-12 mb-3">
                                            <label className="form-label small fw-bold">Detailed Content (Full Description Page)</label>
                                            <textarea className="form-control rounded-3" rows="5" value={formData.longDescription} onChange={(e) => setFormData({...formData, longDescription: e.target.value})} placeholder="Enter all the details about this service..."></textarea>
                                        </div>

                                        <div className="col-md-4 mb-3">
                                            <label className="form-label small fw-bold">Starting Price (₹)</label>
                                            <input type="number" className="form-control rounded-3" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} required />
                                        </div>
                                        <div className="col-md-4 mb-3">
                                            <label className="form-label small fw-bold">Category</label>
                                            <select className="form-select rounded-3" value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})}>
                                                <option>Development</option>
                                                <option>Design</option>
                                                <option>Marketing</option>
                                                <option>Consulting</option>
                                                <option>Finance</option>
                                            </select>
                                        </div>
                                        <div className="col-md-4 mb-3">
                                            <label className="form-label small fw-bold">Icon (FA Class)</label>
                                            <input type="text" className="form-control rounded-3" value={formData.icon} onChange={(e) => setFormData({...formData, icon: e.target.value})} required />
                                        </div>

                                        <div className="col-md-6 mb-3">
                                            <label className="form-label small fw-bold">Stats Value (e.g. 150+)</label>
                                            <input type="text" className="form-control rounded-3" value={formData.stats} onChange={(e) => setFormData({...formData, stats: e.target.value})} placeholder="150+" />
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label small fw-bold">Stats Label (e.g. Happy Clients)</label>
                                            <input type="text" className="form-control rounded-3" value={formData.statsLabel} onChange={(e) => setFormData({...formData, statsLabel: e.target.value})} placeholder="Happy Clients" />
                                        </div>

                                        <div className="col-12 mb-3">
                                            <label className="form-label small fw-bold">Features (comma separated)</label>
                                            <input type="text" className="form-control rounded-3" value={formData.features} onChange={(e) => setFormData({...formData, features: e.target.value})} placeholder="Responsive Design, E-commerce, SEO..." />
                                        </div>

                                        <div className="col-12 mb-3">
                                            <label className="form-label small fw-bold">Tags/Skills (comma separated)</label>
                                            <input type="text" className="form-control rounded-3" value={formData.tags} onChange={(e) => setFormData({...formData, tags: e.target.value})} placeholder="React, Node.js, AWS..." />
                                        </div>

                                        <div className="col-12 mb-3">
                                            <div className="form-check form-switch">
                                                <input className="form-check-input" type="checkbox" checked={formData.isActive} onChange={(e) => setFormData({...formData, isActive: e.target.checked})} id="activeSwitch" />
                                                <label className="form-check-label fw-bold small" htmlFor="activeSwitch">Visible on Public Website</label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="modal-footer bg-light p-3">
                                    <button type="button" className="btn btn-outline-secondary rounded-pill px-4" onClick={() => setShowModal(false)}>Cancel</button>
                                    <button type="submit" className="btn btn-primary rounded-pill px-5 shadow">{editMode ? 'Update Service' : 'Create Service'}</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
            
            <style>{`
                .transition-all { transition: all 0.3s ease; }
                .hover-translate-y:hover { transform: translateY(-5px); }
                .card { transition: transform 0.3s ease, box-shadow 0.3s ease; }
                .card:hover { transform: translateY(-5px); box-shadow: 0 1rem 3rem rgba(0,0,0,.1) !important; }
            `}</style>
        </div>
    );
};

export default Services;
