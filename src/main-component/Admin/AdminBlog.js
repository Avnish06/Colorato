import React, { useState, useEffect } from 'react';
import AdminLayout from './AdminLayout';
import { toast } from 'react-toastify';
import axios from 'axios';

const AdminBlog = () => {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingBlog, setEditingBlog] = useState(null);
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

    const apiUrl = '/api/blogs';

    useEffect(() => {
        fetchBlogs();
    }, []);

    const fetchBlogs = async () => {
        try {
            const { data } = await axios.get(`${apiUrl}/admin`);
            setBlogs(data);
            setLoading(false);
        } catch (error) {
            toast.error('Failed to load blogs');
            setLoading(false);
        }
    };

    const handleEdit = (blog) => {
        setEditingBlog(blog);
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
        window.scrollTo(0, 0);
    };

    const handleChange = (e) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setFormData({ ...formData, [e.target.name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = { ...formData };

        try {
            if (editingBlog) {
                await axios.put(`${apiUrl}/${editingBlog._id}`, payload);
                toast.success('Blog updated successfully!');
            } else {
                await axios.post(apiUrl, payload);
                toast.success('New blog added!');
            }
            setEditingBlog(null);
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
            fetchBlogs();
        } catch (error) {
            toast.error('Operation failed');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this blog post?')) {
            try {
                await axios.delete(`${apiUrl}/${id}`);
                toast.success('Blog removed');
                fetchBlogs();
            } catch (error) {
                toast.error('Failed to delete blog');
            }
        }
    };

    const handleToggleActive = async (blog) => {
        try {
            await axios.put(`${apiUrl}/${blog._id}`, { isActive: !blog.isActive });
            toast.success(`Blog ${blog.isActive ? 'hidden' : 'published'} successfully`);
            fetchBlogs();
        } catch (error) {
            toast.error('Failed to update blog status');
        }
    };

    return (
        <AdminLayout title="Manage Blogs">
            {/* ─── Add / Edit Form ─── */}
            <div className="admin_card card border-0 shadow-sm p-4 mb-4">
                <h5 className="mb-4 fw-bold">
                    <i className={`fa-solid ${editingBlog ? 'fa-pen-to-square' : 'fa-plus-circle'} me-2 text-primary`}></i>
                    {editingBlog ? 'Edit Blog Post' : 'Add New Blog Post'}
                </h5>
                <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                        {/* Title */}
                        <div className="col-md-6">
                            <label className="form-label fw-bold">Blog Title <span className="text-danger">*</span></label>
                            <input type="text" name="title" className="form-control admin_input" value={formData.title} onChange={handleChange} required placeholder="Enter blog title" />
                        </div>
                        {/* Slug */}
                        <div className="col-md-6">
                            <label className="form-label fw-bold">Slug <span className="text-muted fw-normal">(auto-generated if empty)</span></label>
                            <input type="text" name="slug" className="form-control admin_input" value={formData.slug} onChange={handleChange} placeholder="auto-generated-from-title" />
                        </div>
                        {/* Category */}
                        <div className="col-md-4">
                            <label className="form-label fw-bold">Category / Tag</label>
                            <input type="text" name="thumb" className="form-control admin_input" value={formData.thumb} onChange={handleChange} placeholder="e.g. Computing, AI, Design" />
                        </div>
                        {/* Author */}
                        <div className="col-md-4">
                            <label className="form-label fw-bold">Author Name</label>
                            <input type="text" name="author" className="form-control admin_input" value={formData.author} onChange={handleChange} />
                        </div>
                        {/* Author Title */}
                        <div className="col-md-4">
                            <label className="form-label fw-bold">Author Title</label>
                            <input type="text" name="authorTitle" className="form-control admin_input" value={formData.authorTitle} onChange={handleChange} />
                        </div>
                        {/* Thumbnail URL */}
                        <div className="col-md-6">
                            <label className="form-label fw-bold">Thumbnail Image URL</label>
                            <input type="text" name="screens" className="form-control admin_input" value={formData.screens} onChange={handleChange} placeholder="https://example.com/image.jpg" />
                        </div>
                        {/* Detail Image URL */}
                        <div className="col-md-6">
                            <label className="form-label fw-bold">Detail Page Image URL</label>
                            <input type="text" name="bSingle" className="form-control admin_input" value={formData.bSingle} onChange={handleChange} placeholder="https://example.com/detail-image.jpg" />
                        </div>
                        {/* Description */}
                        <div className="col-12">
                            <label className="form-label fw-bold">Description <span className="text-danger">*</span></label>
                            <textarea name="description" className="form-control admin_input" rows="4" value={formData.description} onChange={handleChange} required placeholder="Write the blog content / description here..."></textarea>
                        </div>
                        {/* Date, Comments, Order */}
                        <div className="col-md-4">
                            <label className="form-label fw-bold">Published Date</label>
                            <input type="text" name="create_at" className="form-control admin_input" value={formData.create_at} onChange={handleChange} placeholder="March 24, 2024" />
                        </div>
                        <div className="col-md-4">
                            <label className="form-label fw-bold">Comments Count</label>
                            <input type="text" name="comment" className="form-control admin_input" value={formData.comment} onChange={handleChange} placeholder="0" />
                        </div>
                        <div className="col-md-4">
                            <label className="form-label fw-bold">Display Order</label>
                            <input type="number" name="order" className="form-control admin_input" value={formData.order} onChange={handleChange} />
                        </div>
                        {/* Active Toggle */}
                        <div className="col-12">
                            <div className="form-check form-switch mt-2">
                                <input className="form-check-input" type="checkbox" name="isActive" checked={formData.isActive} onChange={handleChange} id="blogActive" />
                                <label className="form-check-label fw-bold ms-2" htmlFor="blogActive">Active / Visible on Website</label>
                            </div>
                        </div>
                    </div>
                    <div className="mt-4 d-flex gap-2">
                        <button type="submit" className="btn btn-primary px-4 py-2 rounded-pill fw-bold shadow">
                            <i className={`fa-solid ${editingBlog ? 'fa-save' : 'fa-plus'} me-2`}></i>
                            {editingBlog ? 'Update Blog' : 'Create Blog'}
                        </button>
                        {editingBlog && (
                            <button type="button" onClick={() => { setEditingBlog(null); setFormData({ title: '', slug: '', screens: '', bSingle: '', description: '', author: 'Aashu Sharma', authorTitle: 'Founder & CEO', create_at: '', comment: '0', thumb: '', blClass: 'format-standard-image', isActive: true, order: 0 }); }} className="btn btn-light px-4 py-2 rounded-pill fw-bold">
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* ─── Blog List Table ─── */}
            <div className="admin_card card border-0 shadow-sm p-4">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h5 className="mb-0 fw-bold">
                        <i className="fa-solid fa-newspaper me-2 text-primary"></i>
                        All Blog Posts
                    </h5>
                    <span className="badge bg-primary rounded-pill px-3 py-2 fs-6">{blogs.length} Posts</span>
                </div>
                {loading ? (
                    <div className="text-center py-5">
                        <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                        <p className="mt-3 text-muted">Loading blogs...</p>
                    </div>
                ) : blogs.length === 0 ? (
                    <div className="text-center py-5">
                        <i className="fa-solid fa-newspaper fs-1 text-muted mb-3 d-block"></i>
                        <p className="text-muted mb-0">No blog posts found. Add your first blog above!</p>
                    </div>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-hover align-middle border">
                            <thead className="table-light">
                                <tr>
                                    <th className="px-4" style={{width: '80px'}}>Image</th>
                                    <th className="px-4">Title</th>
                                    <th className="px-4">Category</th>
                                    <th className="px-4">Author</th>
                                    <th className="px-4">Date</th>
                                    <th className="px-4 text-center">Status</th>
                                    <th className="px-4 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {blogs.map(blog => (
                                    <tr key={blog._id}>
                                        <td className="px-4">
                                            {blog.screens ? (
                                                <img src={blog.screens} alt={blog.title} style={{width: '60px', height: '45px', objectFit: 'cover', borderRadius: '8px'}} />
                                            ) : (
                                                <div style={{width: '60px', height: '45px', borderRadius: '8px', background: '#e9ecef'}} className="d-flex align-items-center justify-content-center">
                                                    <i className="fa-solid fa-image text-muted"></i>
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-4">
                                            <span className="fw-bold text-dark">{blog.title}</span>
                                            <br />
                                            <small className="text-muted">{blog.slug}</small>
                                        </td>
                                        <td className="px-4">
                                            <span className="badge bg-light text-dark border px-3 py-2">{blog.thumb || '—'}</span>
                                        </td>
                                        <td className="px-4 text-muted small">{blog.author}</td>
                                        <td className="px-4 text-muted small">{blog.create_at || '—'}</td>
                                        <td className="px-4 text-center">
                                            <span
                                                className={`badge rounded-pill px-3 py-2 ${blog.isActive ? 'bg-success text-white' : 'bg-secondary text-white'}`}
                                                style={{cursor: 'pointer'}}
                                                onClick={() => handleToggleActive(blog)}
                                                title="Click to toggle"
                                            >
                                                {blog.isActive ? 'Published' : 'Draft'}
                                            </span>
                                        </td>
                                        <td className="px-4 text-center">
                                            <div className="d-flex gap-2 justify-content-center">
                                                <button onClick={() => handleEdit(blog)} className="btn btn-sm btn-outline-primary px-3 rounded-pill fw-bold">
                                                    <i className="fa-solid fa-pen me-1"></i>Edit
                                                </button>
                                                <button onClick={() => handleDelete(blog._id)} className="btn btn-sm btn-outline-danger px-3 rounded-pill fw-bold">
                                                    <i className="fa-solid fa-trash me-1"></i>Delete
                                                </button>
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

export default AdminBlog;
