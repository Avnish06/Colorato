import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const DynamicPopup = () => {
    const [popup, setPopup] = useState(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const fetchPopupSettings = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/settings');
                if (data && data.popup && data.popup.isActive) {
                    // Check if it was already closed in this session to avoid annoyance
                    const wasClosed = sessionStorage.getItem('popupClosed');
                    if (!wasClosed) {
                        setPopup(data.popup);
                        // Delay showing for better UX
                        setTimeout(() => setIsVisible(true), 2000);
                    }
                }
            } catch (error) {
                console.error('Error loading popup:', error);
            }
        };
        fetchPopupSettings();
    }, []);

    const closePopup = () => {
        setIsVisible(false);
        sessionStorage.setItem('popupClosed', 'true');
    };

    if (!isVisible || !popup) return null;

    return (
        <div className="dynamic_popup_overlay" style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0,0,0,0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            backdropFilter: 'blur(5px)'
        }}>
            <div className="popup_content bg-white rounded-4 overflow-hidden shadow-lg position-relative" style={{
                maxWidth: '500px',
                width: '90%',
                animation: 'fadeUp 0.5s ease-out'
            }}>
                <button onClick={closePopup} className="btn-close position-absolute top-0 end-0 m-3" aria-label="Close"></button>
                
                {popup.image && (
                    <img src={popup.image} alt="Promotional" className="img-fluid w-100" style={{ height: '200px', objectFit: 'cover' }} />
                )}
                
                <div className="p-4 text-center">
                    <h3 className="fw-bold mb-3 text-dark">{popup.title}</h3>
                    <p className="text-muted mb-4">{popup.description}</p>
                    <Link to={popup.link} onClick={closePopup} className="btn btn-primary px-5 py-3 rounded-pill fw-bold w-100 shadow">
                        Learn More <i className="fa-solid fa-arrow-right ms-2"></i>
                    </Link>
                </div>
            </div>

            <style>{`
                @keyframes fadeUp {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
};

export default DynamicPopup;
