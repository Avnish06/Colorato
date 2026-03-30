import React, { useState, useEffect } from 'react';
import AdminLayout from './AdminLayout';
import { toast } from 'react-toastify';
import axios from 'axios';

const AdminHero = () => {
    const [heroData, setHeroData] = useState({
        heading: '',
        description: '',
        images: []
    });
    const [newImageUrl, setNewImageUrl] = useState('');
    const [loading, setLoading] = useState(true);

    const apiUrl = 'http://localhost:5000/api/settings';

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const { data } = await axios.get(apiUrl);
                if (data && data.hero) {
                    setHeroData({
                        ...data.hero,
                        images: data.hero.images || []
                    });
                }
                setLoading(false);
            } catch (error) {
                toast.error('Failed to load hero settings');
                setLoading(false);
            }
        };
        fetchSettings();
    }, []);

    const handleChange = (e) => {
        setHeroData({ ...heroData, [e.target.name]: e.target.value });
    };

    const addImage = () => {
        if (newImageUrl.trim()) {
            setHeroData({ ...heroData, images: [...heroData.images, newImageUrl.trim()] });
            setNewImageUrl('');
        }
    };

    const removeImage = (index) => {
        const updatedImages = heroData.images.filter((_, i) => i !== index);
        setHeroData({ ...heroData, images: updatedImages });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.put(apiUrl, { hero: heroData });
            toast.success('Hero section updated successfully!');
        } catch (error) {
            toast.error('Failed to update hero section');
        }
    };

    return (
        <AdminLayout title="Manage Hero Section">
            <div className="admin_card card border-0 shadow-sm p-4">
                {loading ? <p className="text-muted">Loading settings...</p> : (
                    <form onSubmit={handleSubmit}>
                        <div className="row g-4">
                            <div className="col-lg-12">
                                <label className="form-label fw-bold">Hero Heading</label>
                                <input 
                                    type="text" 
                                    name="heading" 
                                    className="form-control admin_input" 
                                    value={heroData.heading}
                                    onChange={handleChange}
                                    placeholder="Enter main headline"
                                />
                                <small className="text-muted">Tip: Use commas to separate parts you want on different lines.</small>
                            </div>
                            <div className="col-lg-12">
                                <label className="form-label fw-bold">Hero Description</label>
                                <textarea 
                                    name="description" 
                                    className="form-control admin_input" 
                                    rows="3"
                                    value={heroData.description}
                                    onChange={handleChange}
                                    placeholder="Enter subtext description"
                                ></textarea>
                            </div>
                            <div className="col-lg-12">
                                <label className="form-label fw-bold">Hero Slide Images</label>
                                <div className="d-flex gap-2 mb-3">
                                    <input 
                                        type="text" 
                                        className="form-control admin_input" 
                                        value={newImageUrl}
                                        onChange={(e) => setNewImageUrl(e.target.value)}
                                        placeholder="Paste image URL here..."
                                    />
                                    <button type="button" onClick={addImage} className="btn btn-primary px-4 rounded-pill">Add</button>
                                </div>
                                
                                <div className="row g-3">
                                    {heroData.images.map((img, idx) => (
                                        <div key={idx} className="col-md-4 col-lg-3">
                                            <div className="position-relative border rounded overflow-hidden shadow-sm bg-dark" style={{ height: '120px' }}>
                                                <img src={img} alt={`Hero ${idx}`} className="w-100 h-100" style={{ objectFit: 'cover' }} />
                                                <button 
                                                    type="button" 
                                                    onClick={() => removeImage(idx)}
                                                    className="btn btn-danger btn-sm position-absolute top-0 end-0 m-1 rounded-circle"
                                                    style={{ width: '24px', height: '24px', padding: 0 }}
                                                >
                                                    &times;
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                {heroData.images.length === 0 && <p className="text-muted small">No images added yet. Default images will be used.</p>}
                            </div>
                        </div>
                        <div className="mt-5 pt-3 border-top d-flex justify-content-end gap-3">
                            <button type="submit" className="btn btn-primary px-5 py-2 rounded-pill fw-bold shadow">Save Hero Changes</button>
                        </div>
                    </form>
                )}
            </div>
        </AdminLayout>
    );
};

export default AdminHero;
