import React, { useEffect, useState } from 'react';
import api from '../api/api';
import { toast } from 'react-toastify';

const ManageTeam = () => {
    const [team, setTeam] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [selectedId, setSelectedId] = useState(null);

    const [formData, setFormData] = useState({
        name: '',
        title: '',
        image: '',
        slug: '',
        bio: '',
        socials: {
            linkedin: '',
            twitter: '',
            github: '',
            instagram: ''
        },
        isActive: true,
        order: 0
    });

    const fetchTeam = async () => {
        try {
            const { data } = await api.get('/team/admin');
            setTeam(data);
        } catch (error) {
            toast.error('Failed to fetch team members');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTeam();
    }, []);

    const resetForm = () => {
        setFormData({
            name: '',
            title: '',
            image: '',
            slug: '',
            bio: '',
            socials: {
                linkedin: '',
                twitter: '',
                github: '',
                instagram: ''
            },
            isActive: true,
            order: 0
        });
        setEditMode(false);
        setSelectedId(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editMode) {
                await api.put(`/team/${selectedId}`, formData);
                toast.success('Team member updated successfully');
            } else {
                await api.post('/team', formData);
                toast.success('Team member added successfully');
            }
            setShowModal(false);
            resetForm();
            fetchTeam();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Operation failed');
        }
    };

    const handleEdit = (member) => {
        setFormData({
            name: member.name || '',
            title: member.title || '',
            image: member.image || '',
            slug: member.slug || '',
            bio: member.bio || '',
            socials: {
                linkedin: member.socials?.linkedin || '',
                twitter: member.socials?.twitter || '',
                github: member.socials?.github || '',
                instagram: member.socials?.instagram || ''
            },
            isActive: member.isActive !== undefined ? member.isActive : true,
            order: member.order || 0
        });
        setSelectedId(member._id);
        setEditMode(true);
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to remove this team member?')) {
            try {
                await api.delete(`/team/${id}`);
                toast.success('Member removed');
                fetchTeam();
            } catch (error) {
                toast.error('Delete failed');
            }
        }
    };

    return (
        <div className="container-fluid py-4" style={{ backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h1 className="fw-bold m-0 text-dark">Team Management</h1>
                    <p className="text-muted">Manage your agency's expert team members</p>
                </div>
                <button className="btn btn-primary rounded-pill px-4 py-2 shadow-sm" onClick={() => { resetForm(); setShowModal(true); }}>
                    <i className="fa-solid fa-user-plus me-2"></i> Add Team Member
                </button>
            </div>

            {loading ? (
                <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>
            ) : (
                <div className="row g-4">
                    {team.map((member) => (
                        <div className="col-md-6 col-lg-4" key={member._id}>
                            <div className="card h-100 border-0 shadow-sm rounded-4 transition-all hover-translate-y">
                                <div className="card-body p-4">
                                    <div className="d-flex justify-content-between align-items-start mb-3">
                                        <div className="author_avatar">
                                            <img src={member.image} alt={member.name} className="rounded-circle shadow-sm" style={{ width: '80px', height: '80px', objectFit: 'cover' }} 
                                                 onError={(e) => { e.target.src = 'https://via.placeholder.com/80?text=User'; }} />
                                        </div>
                                        <div className="dropdown">
                                            <button className="btn btn-link text-muted p-0" data-bs-toggle="dropdown">
                                                <i className="fa-solid fa-ellipsis-vertical"></i>
                                            </button>
                                            <ul className="dropdown-menu dropdown-menu-end shadow border-0 p-2">
                                                <li><button className="dropdown-item rounded-2" onClick={() => handleEdit(member)}><i className="fa-solid fa-pen-to-square me-2"></i> Edit</button></li>
                                                <li><hr className="dropdown-divider" /></li>
                                                <li><button className="dropdown-item rounded-2 text-danger" onClick={() => handleDelete(member._id)}><i className="fa-solid fa-trash-can me-2"></i> Delete</button></li>
                                            </ul>
                                        </div>
                                    </div>
                                    <h5 className="fw-bold mb-1 text-dark">{member.name}</h5>
                                    <p className="text-primary small fw-bold mb-3">{member.title}</p>
                                    <p className="text-muted small mb-3 line-clamp-3" style={{ height: '4.5em', overflow: 'hidden' }}>{member.bio || 'No bio provided.'}</p>
                                    
                                    <div className="d-flex gap-2 mb-3">
                                        {member.socials?.linkedin && <i className="fa-brands fa-linkedin text-muted"></i>}
                                        {member.socials?.twitter && <i className="fa-brands fa-twitter text-muted"></i>}
                                        {member.socials?.github && <i className="fa-brands fa-github text-muted"></i>}
                                    </div>

                                    <div className="d-flex justify-content-between align-items-center pt-3 border-top">
                                        <span className={`badge rounded-pill ${member.isActive ? 'bg-success bg-opacity-10 text-success' : 'bg-danger bg-opacity-10 text-danger'}`}>
                                            {member.isActive ? 'Active' : 'Inactive'}
                                        </span>
                                        <span className="text-muted small">Order: {member.order}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                    {team.length === 0 && (
                        <div className="col-12 text-center py-5">
                            <div className="bg-white p-5 rounded-4 shadow-sm">
                                <i className="fa-solid fa-users fa-3x text-muted mb-3"></i>
                                <h4>No Team Members Found</h4>
                                <p className="text-muted">Start by adding your core team members.</p>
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
                                <h5 className="modal-title fw-bold m-0">{editMode ? 'Edit Member' : 'Add Team Member'}</h5>
                                <button type="button" className="btn-close btn-close-white" onClick={() => setShowModal(false)}></button>
                            </div>
                            <form onSubmit={handleSubmit}>
                                <div className="modal-body p-4">
                                    <div className="row g-3">
                                        <div className="col-md-6">
                                            <label className="form-label small fw-bold">Full Name</label>
                                            <input type="text" className="form-control" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label small fw-bold">Job Title</label>
                                            <input type="text" className="form-control" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
                                        </div>
                                        <div className="col-12">
                                            <label className="form-label small fw-bold">Image URL</label>
                                            <input type="text" className="form-control" value={formData.image} onChange={(e) => setFormData({...formData, image: e.target.value})} required placeholder="Paste image URL here" />
                                        </div>
                                        <div className="col-12">
                                            <label className="form-label small fw-bold">Bio</label>
                                            <textarea className="form-control" rows="3" value={formData.bio} onChange={(e) => setFormData({...formData, bio: e.target.value})}></textarea>
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label small fw-bold">LinkedIn URL</label>
                                            <input type="text" className="form-control" value={formData.socials.linkedin} onChange={(e) => setFormData({...formData, socials: {...formData.socials, linkedin: e.target.value}})} />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label small fw-bold">Twitter/X URL</label>
                                            <input type="text" className="form-control" value={formData.socials.twitter} onChange={(e) => setFormData({...formData, socials: {...formData.socials, twitter: e.target.value}})} />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label small fw-bold">Github URL</label>
                                            <input type="text" className="form-control" value={formData.socials.github} onChange={(e) => setFormData({...formData, socials: {...formData.socials, github: e.target.value}})} />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label small fw-bold">Order Index</label>
                                            <input type="number" className="form-control" value={formData.order} onChange={(e) => setFormData({...formData, order: e.target.value})} />
                                        </div>
                                        <div className="col-12">
                                            <div className="form-check form-switch">
                                                <input className="form-check-input" type="checkbox" checked={formData.isActive} onChange={(e) => setFormData({...formData, isActive: e.target.checked})} id="activeSwitch" />
                                                <label className="form-check-label" htmlFor="activeSwitch">Active Member</label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="modal-footer bg-light p-3">
                                    <button type="button" className="btn btn-outline-secondary rounded-pill px-4" onClick={() => setShowModal(false)}>Cancel</button>
                                    <button type="submit" className="btn btn-primary rounded-pill px-5 shadow">{editMode ? 'Update Member' : 'Add Member'}</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
            
            <style>{`
                .transition-all { transition: all 0.3s ease; }
                .hover-translate-y:hover { transform: translateY(-5px); }
                .line-clamp-3 {
                    display: -webkit-box;
                    -webkit-line-clamp: 3;
                    -webkit-box-orient: vertical;  
                    overflow: hidden;
                }
            `}</style>
        </div>
    );
};

export default ManageTeam;
