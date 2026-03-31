import React, { useEffect, useState } from 'react';
import api from '../api/api';
import { toast } from 'react-toastify';

const ManageContacts = () => {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedContact, setSelectedContact] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const fetchContacts = async () => {
        try {
            const { data } = await api.get('/contact');
            setContacts(data);
        } catch (error) {
            toast.error('Failed to fetch contact messages');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchContacts();
    }, []);

    const handleToggleRead = async (contact) => {
        try {
            await api.put(`/contact/${contact._id}`);
            toast.success(`Marked as ${contact.isRead ? 'unread' : 'read'}`);
            fetchContacts();
        } catch (error) {
            toast.error('Failed to update status');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this message?')) {
            try {
                await api.delete(`/contact/${id}`);
                toast.success('Message deleted');
                fetchContacts();
            } catch (error) {
                toast.error('Delete failed');
            }
        }
    };

    const openContact = (contact) => {
        setSelectedContact(contact);
        setShowModal(true);
        if (!contact.isRead) {
            handleToggleRead(contact);
        }
    };

    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    return (
        <div className="container-fluid py-4" style={{ backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h1 className="fw-bold m-0 text-dark">Contact Messages</h1>
                    <p className="text-muted">Manage inquiries from your website visitors</p>
                </div>
            </div>

            {loading ? (
                <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>
            ) : (
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="bg-light">
                                <tr>
                                    <th className="px-4 py-3 border-0">Status</th>
                                    <th className="px-4 py-3 border-0">Name</th>
                                    <th className="px-4 py-3 border-0">Subject</th>
                                    <th className="px-4 py-3 border-0">Date</th>
                                    <th className="px-4 py-3 border-0 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {contacts.map((contact) => (
                                    <tr key={contact._id} style={{ cursor: 'pointer', backgroundColor: contact.isRead ? 'transparent' : 'rgba(13, 110, 253, 0.03)' }} onClick={() => openContact(contact)}>
                                        <td className="px-4 py-3">
                                            {contact.isRead ? (
                                                <span className="badge bg-secondary opacity-50 rounded-pill px-3">Read</span>
                                            ) : (
                                                <span className="badge bg-primary rounded-pill px-3">New</span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 text-dark fw-medium">{contact.name}</td>
                                        <td className="px-4 py-3 text-muted">{contact.subject}</td>
                                        <td className="px-4 py-3 text-muted small">{formatDate(contact.createdAt)}</td>
                                        <td className="px-4 py-3 text-center">
                                            <button 
                                                className="btn btn-sm btn-outline-danger border-0 rounded-circle p-2" 
                                                onClick={(e) => { e.stopPropagation(); handleDelete(contact._id); }}
                                                title="Delete Message"
                                            >
                                                <i className="fa-solid fa-trash-can"></i>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {contacts.length === 0 && (
                                    <tr>
                                        <td colSpan="5" className="text-center py-5">
                                            <div className="opacity-25 mb-3"><i className="fa-solid fa-inbox fa-3x"></i></div>
                                            <h5 className="text-muted">No messages found</h5>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Message Detail Modal */}
            {showModal && selectedContact && (
                <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 1050 }}>
                    <div className="modal-dialog modal-lg modal-dialog-centered">
                        <div className="modal-content border-0 rounded-4 shadow-lg overflow-hidden">
                            <div className="modal-header bg-white border-bottom p-4">
                                <h5 className="modal-title fw-bold m-0 text-dark">Message Details</h5>
                                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                            </div>
                            <div className="modal-body p-4">
                                <div className="row g-4">
                                    <div className="col-md-6">
                                        <div className="mb-3">
                                            <label className="text-uppercase small fw-bold text-muted d-block mb-1">From</label>
                                            <p className="border-bottom pb-2 mb-0 fw-medium text-dark">{selectedContact.name}</p>
                                        </div>
                                        <div className="mb-3">
                                            <label className="text-uppercase small fw-bold text-muted d-block mb-1">Email</label>
                                            <p className="border-bottom pb-2 mb-0"><a href={`mailto:${selectedContact.email}`} className="text-primary text-decoration-none">{selectedContact.email}</a></p>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="mb-3">
                                            <label className="text-uppercase small fw-bold text-muted d-block mb-1">Phone</label>
                                            <p className="border-bottom pb-2 mb-0 text-dark">{selectedContact.phone || 'N/A'}</p>
                                        </div>
                                        <div className="mb-3">
                                            <label className="text-uppercase small fw-bold text-muted d-block mb-1">Received At</label>
                                            <p className="border-bottom pb-2 mb-0 text-dark">{formatDate(selectedContact.createdAt)}</p>
                                        </div>
                                    </div>
                                    <div className="col-12">
                                        <div className="mb-3">
                                            <label className="text-uppercase small fw-bold text-muted d-block mb-1">Subject</label>
                                            <p className="border-bottom pb-2 mb-0 fw-bold text-dark">{selectedContact.subject}</p>
                                        </div>
                                    </div>
                                    <div className="col-12">
                                        <div>
                                            <label className="text-uppercase small fw-bold text-muted d-block mb-1">Message</label>
                                            <div className="bg-light p-4 rounded-4 text-dark" style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
                                                {selectedContact.message}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="modal-footer bg-light border-0 p-3">
                                <button type="button" className="btn btn-outline-secondary rounded-pill px-4" onClick={() => setShowModal(false)}>Close</button>
                                <button 
                                    className={`btn ${selectedContact.isRead ? 'btn-outline-primary' : 'btn-primary'} rounded-pill px-4`}
                                    onClick={() => handleToggleRead(selectedContact)}
                                >
                                    {selectedContact.isRead ? 'Mark as Unread' : 'Mark as Read'}
                                </button>
                                <a href={`mailto:${selectedContact.email}`} className="btn btn-primary rounded-pill px-4">
                                    <i className="fa-solid fa-reply me-2"></i> Reply
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageContacts;
