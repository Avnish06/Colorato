import React, { useState, useEffect } from 'react';
import AdminLayout from './AdminLayout';
import { toast } from 'react-toastify';
import axios from 'axios';

const AdminServices = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingService, setEditingService] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        icon: '',
        isActive: true,
        features: ''
    });

    const apiUrl = 'http://localhost:5000/api/services';

    useEffect(() => {
        fetchServices();
    }, []);

    const fetchServices = async () => {
        try {
            const { data } = await axios.get(apiUrl);
            setServices(data);
            setLoading(false);
        } catch (error) {
            toast.error('Failed to load services');
            setLoading(false);
        }
    };

    const handleEdit = (service) => {
        setEditingService(service);
        setFormData({
            title: service.title,
            description: service.description,
            icon: service.icon,
            isActive: service.isActive,
            features: service.features ? service.features.join(', ') : ''
        });
        window.scrollTo(0, 0);
    };

    const handleChange = (e) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setFormData({ ...formData, [e.target.name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = {
            ...formData,
            features: formData.features.split(',').map(f => f.trim()).filter(f => f !== '')
        };

        try {
            if (editingService) {
                await axios.put(`${apiUrl}/${editingService._id}`, payload);
                toast.success('Service updated successfully!');
            } else {
                await axios.post(apiUrl, payload);
                toast.success('New service added!');
            }
            setEditingService(null);
            setFormData({ title: '', description: '', icon: '', isActive: true, features: '' });
            fetchServices();
        } catch (error) {
            toast.error('Operation failed');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this service?')) {
            try {
                await axios.delete(`${apiUrl}/${id}`);
                toast.success('Service removed');
                fetchServices();
            } catch (error) {
                toast.error('Failed to delete service');
            }
        }
    };

    return (
        <AdminLayout title="Manage Services">
            <div className="admin_card card border-0 shadow-sm p-4 mb-4">
                <h5 className="mb-4 fw-bold">{editingService ? 'Edit Service' : 'Add New Service'}</h5>
                <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                        <div className="col-md-6">
                            <label className="form-label fw-bold">Service Title</label>
                            <input type="text" name="title" className="form-control admin_input" value={formData.title} onChange={handleChange} required />
                        </div>
                        <div className="col-md-6">
                            <label className="form-label fw-bold">Icon Class (FontAwesome)</label>
                            <input type="text" name="icon" className="form-control admin_input" value={formData.icon} onChange={handleChange} placeholder="fa-laptop-code" />
                        </div>
                        <div className="col-12">
                            <label className="form-label fw-bold">Short Description</label>
                            <textarea name="description" className="form-control admin_input" rows="2" value={formData.description} onChange={handleChange}></textarea>
                        </div>
                        <div className="col-12">
                            <label className="form-label fw-bold">Features (Comma separated)</label>
                            <input type="text" name="features" className="form-control admin_input" value={formData.features} onChange={handleChange} placeholder="Feature 1, Feature 2, Feature 3" />
                        </div>
                        <div className="col-12">
                            <div className="form-check form-switch mt-2">
                                <input className="form-check-input" type="checkbox" name="isActive" checked={formData.isActive} onChange={handleChange} id="serviceActive" />
                                <label className="form-check-label fw-bold ms-2" htmlFor="serviceActive">Active / Visible on Website</label>
                            </div>
                        </div>
                    </div>
                    <div className="mt-4 d-flex gap-2">
                        <button type="submit" className="btn btn-primary px-4 py-2 rounded-pill fw-bold shadow">
                            {editingService ? 'Update Service' : 'Create Service'}
                        </button>
                        {editingService && (
                            <button type="button" onClick={() => setEditingService(null)} className="btn btn-light px-4 py-2 rounded-pill fw-bold">Cancel</button>
                        )}
                    </div>
                </form>
            </div>

            <div className="admin_card card border-0 shadow-sm p-4">
                <h5 className="mb-4 fw-bold">Existing Services</h5>
                {loading ? <p>Loading...</p> : (
                    <div className="table-responsive">
                        <table className="table table-hover align-middle border">
                            <thead className="table-light">
                                <tr>
                                    <th className="px-4">Service</th>
                                    <th className="px-4">Description</th>
                                    <th className="px-4 text-center">Status</th>
                                    <th className="px-4 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {services.map(s => (
                                    <tr key={s._id}>
                                        <td className="px-4">
                                            <div className="d-flex align-items-center gap-3">
                                                <i className={`fa-solid ${s.icon} text-primary fs-5`}></i>
                                                <span className="fw-bold text-dark">{s.title}</span>
                                            </div>
                                        </td>
                                        <td className="px-4 text-muted small" style={{maxWidth: '300px'}}>{s.description}</td>
                                        <td className="px-4 text-center">
                                            <span className={`badge rounded-pill px-3 py-2 ${s.isActive ? 'bg-success text-white' : 'bg-secondary text-white'}`}>
                                                {s.isActive ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                        <td className="px-4 text-center">
                                            <div className="d-flex gap-2 justify-content-center">
                                                <button onClick={() => handleEdit(s)} className="btn btn-sm btn-outline-primary px-3 rounded-pill fw-bold">Edit</button>
                                                <button onClick={() => handleDelete(s._id)} className="btn btn-sm btn-outline-danger px-3 rounded-pill fw-bold">Delete</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
};

export default AdminServices;
