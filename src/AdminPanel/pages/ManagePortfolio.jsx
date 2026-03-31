import React, { useEffect, useState } from 'react';
import api from '../api/api';
import { toast } from 'react-toastify';

const ManagePortfolio = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [selectedId, setSelectedId] = useState(null);

    const [formData, setFormData] = useState({
        title: '',
        category: 'Organization',
        image: '',
        url: '',
        description: '',
        thumb1: 'Responsive Website Design',
        thumb2: '',
        tags: '',
        isActive: true,
        order: 0
    });
 
    const fetchProjects = async () => {
        try {
            const { data } = await api.get('/portfolio/admin');
            setProjects(data);
        } catch (error) {
            toast.error('Failed to fetch portfolio projects');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    const resetForm = () => {
        setFormData({
            title: '',
            category: 'Organization',
            image: '',
            url: '',
            description: '',
            thumb1: 'Responsive Website Design',
            thumb2: '',
            tags: '',
            isActive: true,
            order: 0
        });
        setEditMode(false);
        setSelectedId(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = {
            ...formData,
            tags: typeof formData.tags === 'string' ? formData.tags.split(',').map(t => t.trim()).filter(t => t) : formData.tags
        };

        try {
            if (editMode) {
                await api.put(`/portfolio/${selectedId}`, payload);
                toast.success('Project updated successfully');
            } else {
                await api.post('/portfolio', payload);
                toast.success('Project added successfully');
            }
            setShowModal(false);
            resetForm();
            fetchProjects();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Operation failed');
        }
    };

    const handleEdit = (project) => {
        setFormData({
            title: project.title || '',
            category: project.category || 'Organization',
            image: project.image || '',
            url: project.url || '',
            description: project.description || '',
            thumb1: project.thumb1 || 'Responsive Website Design',
            thumb2: project.thumb2 || '',
            tags: project.tags ? project.tags.join(', ') : '',
            isActive: project.isActive !== undefined ? project.isActive : true,
            order: project.order || 0
        });
        setSelectedId(project._id);
        setEditMode(true);
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this project?')) {
            try {
                await api.delete(`/portfolio/${id}`);
                toast.success('Project deleted');
                fetchProjects();
            } catch (error) {
                toast.error('Delete failed');
            }
        }
    };

    return (
        <div className="container-fluid py-4" style={{ backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h1 className="fw-bold m-0 text-dark">Portfolio Management</h1>
                    <p className="text-muted">Manage your agency's showcased projects and case studies</p>
                </div>
                <button className="btn btn-primary rounded-pill px-4 py-2 shadow-sm" onClick={() => { resetForm(); setShowModal(true); }}>
                    <i className="fa-solid fa-plus me-2"></i> Add New Project
                </button>
            </div>

            {loading ? (
                <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>
            ) : (
                <div className="row g-4">
                    {projects.map((project) => (
                        <div className="col-md-6 col-lg-4" key={project._id}>
                            <div className="card h-100 border-0 shadow-sm rounded-4 transition-all hover-translate-y overflow-hidden">
                                <div className="position-relative">
                                    <img src={project.image} alt={project.title} className="card-img-top" style={{ height: '220px', objectFit: 'cover' }} 
                                         onError={(e) => { e.target.src = 'https://via.placeholder.com/400x220?text=Project+Image'; }} />
                                    <div className="position-absolute top-0 end-0 m-3 d-flex gap-2">
                                        <button className="btn btn-white btn-sm rounded-circle shadow-sm" onClick={() => handleEdit(project)} title="Edit">
                                            <i className="fa-solid fa-pen text-primary"></i>
                                        </button>
                                        <button className="btn btn-white btn-sm rounded-circle shadow-sm" onClick={() => handleDelete(project._id)} title="Delete">
                                            <i className="fa-solid fa-trash text-danger"></i>
                                        </button>
                                    </div>
                                </div>
                                <div className="card-body p-4 d-flex flex-column">
                                    <div className="mb-2">
                                        <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-3 small">{project.category}</span>
                                        {!project.isActive && <span className="ms-2 badge bg-danger bg-opacity-10 text-danger rounded-pill px-3 small">Inactive</span>}
                                    </div>
                                    <h5 className="fw-bold mb-2 text-dark line-clamp-1">{project.title}</h5>
                                    <p className="text-muted small mb-3 flex-grow-1 line-clamp-2">{project.description || 'No description provided.'}</p>
                                    
                                    <div className="pt-3 border-top d-flex justify-content-between align-items-center">
                                        <div className="d-flex gap-2">
                                            {project.url && <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-primary rounded-pill px-3">Live Link</a>}
                                        </div>
                                        <small className="text-muted">Order: {project.order}</small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                    {projects.length === 0 && (
                        <div className="col-12 text-center py-5">
                            <div className="bg-white p-5 rounded-4 shadow-sm">
                                <i className="fa-solid fa-briefcase fa-3x text-muted mb-3"></i>
                                <h4>No Projects Found</h4>
                                <p className="text-muted">Start by adding your first project to the portfolio.</p>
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
                                <h5 className="modal-title fw-bold m-0">{editMode ? 'Edit Project' : 'Add New Project'}</h5>
                                <button type="button" className="btn-close btn-close-white" onClick={() => setShowModal(false)}></button>
                            </div>
                            <form onSubmit={handleSubmit}>
                                <div className="modal-body p-4">
                                    <div className="row g-3">
                                        <div className="col-md-8">
                                            <label className="form-label small fw-bold">Project Title</label>
                                            <input type="text" className="form-control" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required placeholder="e.g. HealthCare App Suite" />
                                        </div>
                                        <div className="col-md-4">
                                            <label className="form-label small fw-bold">Category</label>
                                            <select className="form-select" value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})}>
                                                <option>Organization</option>
                                                <option>Institute</option>
                                                <option>Hospital</option>
                                                <option>Charitable Trust</option>
                                                <option>Dental Clinic</option>
                                                <option>Other</option>
                                            </select>
                                        </div>
                                        <div className="col-12">
                                            <label className="form-label small fw-bold">Main Image URL</label>
                                            <input type="text" className="form-control" value={formData.image} onChange={(e) => setFormData({...formData, image: e.target.value})} required placeholder="Paste high-quality image URL" />
                                        </div>
                                        <div className="col-12">
                                            <label className="form-label small fw-bold">Live Project Link (Project URL)</label>
                                            <input type="text" className="form-control" value={formData.url} onChange={(e) => setFormData({...formData, url: e.target.value})} placeholder="https://example.com" />
                                        </div>
                                        <div className="col-12">
                                            <label className="form-label small fw-bold">Detailed Description</label>
                                            <textarea className="form-control" rows="4" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} placeholder="Tell us about the project, challenges, and solutions..."></textarea>
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label small fw-bold">Primary Highlight (thumb1)</label>
                                            <input type="text" className="form-control" value={formData.thumb1} onChange={(e) => setFormData({...formData, thumb1: e.target.value})} placeholder="e.g. UI/UX Design" />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label small fw-bold">Secondary Highlight (thumb2)</label>
                                            <input type="text" className="form-control" value={formData.thumb2} onChange={(e) => setFormData({...formData, thumb2: e.target.value})} placeholder="e.g. React Native" />
                                        </div>
                                        <div className="col-md-12">
                                            <label className="form-label small fw-bold">Tags/Technologies (comma separated)</label>
                                            <input type="text" className="form-control" value={formData.tags} onChange={(e) => setFormData({...formData, tags: e.target.value})} placeholder="React, Node.js, MongoDB..." />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label small fw-bold">Sorting Order</label>
                                            <input type="number" className="form-control" value={formData.order} onChange={(e) => setFormData({...formData, order: e.target.value})} />
                                        </div>
                                        <div className="col-md-6 d-flex align-items-end">
                                            <div className="form-check form-switch mb-2">
                                                <input className="form-check-input" type="checkbox" checked={formData.isActive} onChange={(e) => setFormData({...formData, isActive: e.target.checked})} id="projectActive" />
                                                <label className="form-check-label fw-bold" htmlFor="projectActive">Visible in Portfolio</label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="modal-footer bg-light p-3">
                                    <button type="button" className="btn btn-outline-secondary rounded-pill px-4" onClick={() => setShowModal(false)}>Cancel</button>
                                    <button type="submit" className="btn btn-primary rounded-pill px-5 shadow">{editMode ? 'Update Project' : 'Save Project'}</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
                .transition-all { transition: all 0.3s ease; }
                .hover-translate-y:hover { transform: translateY(-8px); box-shadow: 0 1rem 3rem rgba(0,0,0,.15) !important; }
                .btn-white { background: white; border: none; }
                .line-clamp-1 { display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; }
                .line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
            `}</style>
        </div>
    );
};

export default ManagePortfolio;
