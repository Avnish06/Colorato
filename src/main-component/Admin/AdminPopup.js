import React, { useState, useEffect } from 'react';
import AdminLayout from './AdminLayout';
import { toast } from 'react-toastify';
import axios from 'axios';

const AdminPopup = () => {
    const [popupData, setPopupData] = useState({
        isActive: false,
        title: '',
        description: '',
        image: '',
        link: ''
    });
    const [loading, setLoading] = useState(true);

    const apiUrl = 'http://localhost:5000/api/settings';

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const { data } = await axios.get(apiUrl);
                if (data && data.popup) {
                    setPopupData(data.popup);
                }
                setLoading(false);
            } catch (error) {
                toast.error('Failed to load popup settings');
                setLoading(false);
            }
        };
        fetchSettings();
    }, []);

    const handleChange = (e) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setPopupData({ ...popupData, [e.target.name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.put(apiUrl, { popup: popupData });
            toast.success('Pop-up settings updated successfully!');
        } catch (error) {
            toast.error('Failed to update pop-up');
        }
    };

    return (
        <AdminLayout title="Manage Website Pop-up">
            <div className="admin_card card border-0 shadow-sm p-4">
                {loading ? <p className="text-muted">Loading settings...</p> : (
                    <form onSubmit={handleSubmit}>
                        <div className="form-check form-switch mb-4">
                            <input 
                                className="form-check-input" 
                                type="checkbox" 
                                id="popupSwitch" 
                                name="isActive"
                                checked={popupData.isActive}
                                onChange={handleChange}
                                style={{ transform: 'scale(1.5)', marginLeft: '-2.5em' }}
                            />
                            <label className="form-check-label fw-bold ms-3 mt-1" htmlFor="popupSwitch">
                                Enable Promotional Pop-up
                            </label>
                        </div>

                        <div className={`row g-4 ${!popupData.isActive ? 'opacity-50' : ''}`} style={{ transition: 'opacity 0.3s' }}>
                            <div className="col-lg-6">
                                <label className="form-label fw-bold">Pop-up Title</label>
                                <input 
                                    type="text" 
                                    name="title" 
                                    className="form-control admin_input" 
                                    value={popupData.title}
                                    onChange={handleChange}
                                    disabled={!popupData.isActive}
                                />
                            </div>
                            <div className="col-lg-6">
                                <label className="form-label fw-bold">Call-to-Action Link</label>
                                <input 
                                    type="text" 
                                    name="link" 
                                    className="form-control admin_input" 
                                    value={popupData.link}
                                    onChange={handleChange}
                                    placeholder="/contact or https://..."
                                    disabled={!popupData.isActive}
                                />
                            </div>
                            <div className="col-lg-12">
                                <label className="form-label fw-bold">Pop-up Description</label>
                                <textarea 
                                    name="description" 
                                    className="form-control admin_input" 
                                    rows="3"
                                    value={popupData.description}
                                    onChange={handleChange}
                                    disabled={!popupData.isActive}
                                ></textarea>
                            </div>
                            <div className="col-lg-12">
                                <label className="form-label fw-bold">Pop-up Image URL (Optional)</label>
                                <input 
                                    type="text" 
                                    name="image" 
                                    className="form-control admin_input" 
                                    value={popupData.image}
                                    onChange={handleChange}
                                    disabled={!popupData.isActive}
                                />
                            </div>
                        </div>
                        <div className="mt-5 pt-3 border-top d-flex justify-content-end gap-3">
                            <button type="submit" className="btn btn-primary px-5 py-2 rounded-pill fw-bold shadow">Save Pop-up Settings</button>
                        </div>
                    </form>
                )}
            </div>
        </AdminLayout>
    );
};

export default AdminPopup;
