import React, { useEffect, useState } from 'react';
import api from '../api/api';
import { toast } from 'react-toastify';

const ManageBlogs = () => {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [selectedId, setSelectedId] = useState(null);

    const [formData, setFormData] = useState({
        title: '',
        slug: '',
        screens: '',
        bSingle: '',
        description: '',
        author: 'Aashu Sharma',
        authorTitle: 'Founder & CEO',
        create_at: '',
        comment: '0',
        thumb: '',
        blClass: 'format-standard-image',
        isActive: true,
        order: 0
    });

    const fetchBlogs = async () => {
        try {
            const { data } = await api.get('/blogs/admin');
            setBlogs(data);
        } catch (error) {
            toast.error('Failed to fetch blogs');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBlogs();
    }, []);

    const resetForm = () => {
        setFormData({
            title: '',
            slug: '',
            screens: '',
            bSingle: '',
            description: '',
            author: 'Aashu Sharma',
            authorTitle: 'Founder & CEO',
            create_at: '',
            comment: '0',
            thumb: '',
            blClass: 'format-standard-image',
            isActive: true,
            order: 0
        });
        setEditMode(false);
        setSelectedId(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = { ...formData };

        try {
            if (editMode) {
                await api.put(`/blogs/${selectedId}`, payload);
                toast.success('Blog updated successfully');
            } else {
                await api.post('/blogs', payload);
                toast.success('Blog created successfully');
            }
            setShowModal(false);
            resetForm();
            fetchBlogs();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Operation failed');
        }
    };

    const handleEdit = (blog) => {
        setFormData({
            title: blog.title || '',
            slug: blog.slug || '',
            screens: blog.screens || '',
            bSingle: blog.bSingle || '',
            description: blog.description || '',
            author: blog.author || 'Aashu Sharma',
            authorTitle: blog.authorTitle || 'Founder & CEO',
            create_at: blog.create_at || '',
            comment: blog.comment || '0',
            thumb: blog.thumb || '',
            blClass: blog.blClass || 'format-standard-image',
            isActive: blog.isActive !== undefined ? blog.isActive : true,
            order: blog.order || 0
        });
        setSelectedId(blog._id);
        setEditMode(true);
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this blog post?')) {
            try {
                await api.delete(`/blogs/${id}`);
                toast.success('Blog deleted');
                fetchBlogs();
            } catch (error) {
                toast.error('Delete failed');
            }
        }
    };

    const handleToggleActive = async (blog) => {
        try {
            await api.put(`/blogs/${blog._id}`, { isActive: !blog.isActive });
            toast.success(`Blog ${blog.isActive ? 'unpublished' : 'published'} successfully`);
            fetchBlogs();
        } catch (error) {
            toast.error('Status update failed');
        }
    };

    return (
        <div className="container-fluid py-4" style={{ backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h1 className="fw-bold m-0 text-dark">Blog Management</h1>
                    <p className="text-muted">Create, edit and manage all your blog posts</p>
                </div>
                <button className="btn btn-primary rounded-pill px-4 py-2 shadow-sm" onClick={() => { resetForm(); setShowModal(true); }}>
                    <i className="fa-solid fa-plus me-2"></i> New Blog Post
                </button>
            </div>

            {/* Stats Row */}
            <div className="row g-3 mb-4">
                <div className="col-md-4">
                    <div className="card border-0 shadow-sm rounded-4 p-3">
                        <div className="d-flex align-items-center gap-3">
                            <div className="bg-primary bg-opacity-10 text-primary p-3 rounded-4">
                                <i className="fa-solid fa-newspaper fa-lg"></i>
                            </div>
                            <div>
                                <div className="text-muted small">Total Posts</div>
                                <div className="fw-bold fs-4">{blogs.length}</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card border-0 shadow-sm rounded-4 p-3">
                        <div className="d-flex align-items-center gap-3">
                            <div className="bg-success bg-opacity-10 text-success p-3 rounded-4">
                                <i className="fa-solid fa-circle-check fa-lg"></i>
                            </div>
                            <div>
                                <div className="text-muted small">Published</div>
                                <div className="fw-bold fs-4">{blogs.filter(b => b.isActive).length}</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card border-0 shadow-sm rounded-4 p-3">
                        <div className="d-flex align-items-center gap-3">
                            <div className="bg-warning bg-opacity-10 text-warning p-3 rounded-4">
                                <i className="fa-solid fa-pen-ruler fa-lg"></i>
                            </div>
                            <div>
                                <div className="text-muted small">Drafts</div>
                                <div className="fw-bold fs-4">{blogs.filter(b => !b.isActive).length}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>
            ) : (
                <div className="row g-4">
                    {blogs.map((blog) => (
                        <div className="col-md-6 col-lg-4" key={blog._id}>
                            <div className="card h-100 border-0 shadow-sm rounded-4 transition-all overflow-hidden">
                                {/* Blog Image */}
                                {blog.screens ? (
                                    <div style={{ height: '180px', overflow: 'hidden' }}>
                                        <img
                                            src={blog.screens}
                                            alt={blog.title}
                                            className="w-100 h-100"
                                            style={{ objectFit: 'cover' }}
                                        />
                                    </div>
                                ) : (
                                    <div
                                        className="d-flex align-items-center justify-content-center bg-light"
                                        style={{ height: '180px' }}
                                    >
                                        <i className="fa-solid fa-image fa-3x text-muted opacity-25"></i>
                                    </div>
                                )}

                                <div className="card-body p-4 d-flex flex-column">
                                    <div className="d-flex justify-content-between align-items-start mb-2">
                                        <div className="d-flex align-items-center gap-2 flex-wrap">
                                            {blog.thumb && (
                                                <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-3 small">
                                                    {blog.thumb}
                                                </span>
                                            )}
                                            <span className={`badge rounded-pill px-2 small ${blog.isActive ? 'bg-success bg-opacity-10 text-success' : 'bg-warning bg-opacity-10 text-warning'}`}>
                                                {blog.isActive ? 'Published' : 'Draft'}
                                            </span>
                                        </div>
                                        <div className="dropdown">
                                            <button className="btn btn-link text-muted p-0" data-bs-toggle="dropdown">
                                                <i className="fa-solid fa-ellipsis-vertical"></i>
                                            </button>
                                            <ul className="dropdown-menu dropdown-menu-end shadow border-0 p-2">
                                                <li>
                                                    <button className="dropdown-item rounded-2" onClick={() => handleEdit(blog)}>
                                                        <i className="fa-solid fa-pen-to-square me-2"></i> Edit
                                                    </button>
                                                </li>
                                                <li>
                                                    <button className="dropdown-item rounded-2" onClick={() => handleToggleActive(blog)}>
                                                        <i className={`fa-solid ${blog.isActive ? 'fa-eye-slash' : 'fa-eye'} me-2`}></i>
                                                        {blog.isActive ? 'Unpublish' : 'Publish'}
                                                    </button>
                                                </li>
                                                <li><hr className="dropdown-divider" /></li>
                                                <li>
                                                    <button className="dropdown-item rounded-2 text-danger" onClick={() => handleDelete(blog._id)}>
                                                        <i className="fa-solid fa-trash-can me-2"></i> Delete
                                                    </button>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>

                                    <h5 className="fw-bold mb-2 text-dark" style={{ lineHeight: 1.4, fontSize: '1rem' }}>{blog.title}</h5>
                                    <p className="text-muted small mb-3 flex-grow-1" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                        {blog.description}
                                    </p>

                                    <div className="d-flex justify-content-between align-items-center pt-3 border-top">
                                        <div className="d-flex align-items-center gap-2">
                                            <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fw-bold" style={{ width: '28px', height: '28px', fontSize: '11px' }}>
                                                {blog.author ? blog.author.split(' ').map(n => n[0]).join('') : 'A'}
                                            </div>
                                            <span className="small text-muted">{blog.author}</span>
                                        </div>
                                        <span className="small text-muted">
                                            <i className="fa-regular fa-calendar me-1"></i>
                                            {blog.create_at || '—'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                    {blogs.length === 0 && (
                        <div className="col-12 text-center py-5">
                            <div className="bg-white p-5 rounded-4 shadow-sm">
                                <i className="fa-solid fa-feather-pointed fa-3x text-muted mb-3"></i>
                                <h4>No Blog Posts Yet</h4>
                                <p className="text-muted">Click "New Blog Post" to create your first article.</p>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Create / Edit Modal */}
            {showModal && (
                <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 1050 }}>
                    <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
                        <div className="modal-content border-0 rounded-4 shadow-lg overflow-hidden">
                            <div className="modal-header bg-primary text-white p-4">
                                <h5 className="modal-title fw-bold m-0">
                                    <i className={`fa-solid ${editMode ? 'fa-pen-to-square' : 'fa-plus-circle'} me-2`}></i>
                                    {editMode ? 'Edit Blog Post' : 'Create New Blog Post'}
                                </h5>
                                <button type="button" className="btn-close btn-close-white" onClick={() => setShowModal(false)}></button>
                            </div>
                            <form onSubmit={handleSubmit}>
                                <div className="modal-body p-4">
                                    <div className="row g-3">
                                        {/* Title */}
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label small fw-bold">Blog Title <span className="text-danger">*</span></label>
                                            <input type="text" className="form-control rounded-3" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required placeholder="Enter blog title" />
                                        </div>
                                        {/* Slug */}
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label small fw-bold">URL Slug <span className="text-muted fw-normal">(auto if empty)</span></label>
                                            <input type="text" className="form-control rounded-3" value={formData.slug} onChange={(e) => setFormData({...formData, slug: e.target.value})} placeholder="auto-generated-from-title" />
                                        </div>

                                        {/* Description */}
                                        <div className="col-12 mb-3">
                                            <label className="form-label small fw-bold">Blog Content / Description <span className="text-danger">*</span></label>
                                            <textarea className="form-control rounded-3" rows="5" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required placeholder="Write the blog content here..."></textarea>
                                        </div>

                                        {/* Thumbnail Image */}
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label small fw-bold">Thumbnail Image URL</label>
                                            <input type="text" className="form-control rounded-3" value={formData.screens} onChange={(e) => setFormData({...formData, screens: e.target.value})} placeholder="https://example.com/image.jpg" />
                                        </div>
                                        {/* Detail Image */}
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label small fw-bold">Detail Page Image URL</label>
                                            <input type="text" className="form-control rounded-3" value={formData.bSingle} onChange={(e) => setFormData({...formData, bSingle: e.target.value})} placeholder="https://example.com/detail.jpg" />
                                        </div>

                                        {/* Category */}
                                        <div className="col-md-4 mb-3">
                                            <label className="form-label small fw-bold">Category / Tag</label>
                                            <input type="text" className="form-control rounded-3" value={formData.thumb} onChange={(e) => setFormData({...formData, thumb: e.target.value})} placeholder="e.g. Computing, AI, Design" />
                                        </div>
                                        {/* Author */}
                                        <div className="col-md-4 mb-3">
                                            <label className="form-label small fw-bold">Author Name</label>
                                            <input type="text" className="form-control rounded-3" value={formData.author} onChange={(e) => setFormData({...formData, author: e.target.value})} />
                                        </div>
                                        {/* Author Title */}
                                        <div className="col-md-4 mb-3">
                                            <label className="form-label small fw-bold">Author Title</label>
                                            <input type="text" className="form-control rounded-3" value={formData.authorTitle} onChange={(e) => setFormData({...formData, authorTitle: e.target.value})} />
                                        </div>

                                        {/* Date */}
                                        <div className="col-md-4 mb-3">
                                            <label className="form-label small fw-bold">Published Date</label>
                                            <input type="text" className="form-control rounded-3" value={formData.create_at} onChange={(e) => setFormData({...formData, create_at: e.target.value})} placeholder="March 24, 2024" />
                                        </div>
                                        {/* Comments */}
                                        <div className="col-md-4 mb-3">
                                            <label className="form-label small fw-bold">Comments Count</label>
                                            <input type="text" className="form-control rounded-3" value={formData.comment} onChange={(e) => setFormData({...formData, comment: e.target.value})} placeholder="0" />
                                        </div>
                                        {/* Order */}
                                        <div className="col-md-4 mb-3">
                                            <label className="form-label small fw-bold">Display Order</label>
                                            <input type="number" className="form-control rounded-3" value={formData.order} onChange={(e) => setFormData({...formData, order: e.target.value})} />
                                        </div>

                                        {/* Active Toggle */}
                                        <div className="col-12 mb-3">
                                            <div className="form-check form-switch">
                                                <input className="form-check-input" type="checkbox" checked={formData.isActive} onChange={(e) => setFormData({...formData, isActive: e.target.checked})} id="blogActiveSwitch" />
                                                <label className="form-check-label fw-bold small" htmlFor="blogActiveSwitch">Publish on Website</label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="modal-footer bg-light p-3">
                                    <button type="button" className="btn btn-outline-secondary rounded-pill px-4" onClick={() => setShowModal(false)}>Cancel</button>
                                    <button type="submit" className="btn btn-primary rounded-pill px-5 shadow">
                                        <i className={`fa-solid ${editMode ? 'fa-save' : 'fa-plus'} me-2`}></i>
                                        {editMode ? 'Update Blog' : 'Create Blog'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
                .transition-all { transition: all 0.3s ease; }
                .card { transition: transform 0.3s ease, box-shadow 0.3s ease; }
                .card:hover { transform: translateY(-5px); box-shadow: 0 1rem 3rem rgba(0,0,0,.1) !important; }
            `}</style>
        </div>
    );
};

export default ManageBlogs;
