import React, { useState, useEffect } from 'react';
import './PromoModal.scss';

const PromoModal = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });

    useEffect(() => {
        // Show modal on load
        const timer = setTimeout(() => {
            setIsOpen(true);
        }, 1000); // 1 second delay

        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        // Target date: 26th March 2026, 23:59:59 IST
        const targetDate = new Date("2026-03-26T23:59:59+05:30").getTime();

        const countdown = setInterval(() => {
            const now = new Date().getTime();
            const distance = targetDate - now;

            if (distance < 0) {
                clearInterval(countdown);
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            setTimeLeft({ days, hours, minutes, seconds });
        }, 1000);

        return () => clearInterval(countdown);
    }, []);

    if (!isOpen) return null;

    return (
        <div className="promo-modal-overlay">
            <div className="promo-modal-content">
                <button className="promo-modal-close" onClick={() => setIsOpen(false)}>
                    <i className="ti-close"></i>
                </button>
                
                <div className="promo-modal-header">
                    <span className="promo-badge">
                        <i className="ti-flame"></i> LIMITED TIME OFFER
                    </span>
                    <h2>Jai Ho 🎉</h2>
                    <p>Campaign</p>
                </div>

                <div className="promo-modal-body">
                    <div className="promo-fee-card">
                        <span className="fee-label">CONSULTATION FEE</span>
                        <div className="fee-amount">
                            <span className="currency-just">Just</span>
                            <span className="currency-symbol">₹</span>
                            <span className="amount">24,999</span>
                        </div>
                        
                        <div className="promo-grant-box">
                            <div className="grant-icon">
                                <i className="ti-money"></i>
                            </div>
                            <div className="grant-details">
                                <h4>Upto <span>₹5 Crore</span></h4>
                                <h5>Non-Refundable Grant</h5>
                                <p>Government-backed funding for your business</p>
                            </div>
                        </div>
                    </div>

                    <div className="promo-validity">
                        <i className="ti-time"></i> Valid Only: <strong>19th March – 26th March</strong>
                    </div>
                </div>

                <div className="promo-modal-countdown">
                    <div className="countdown-label">ENDS IN</div>
                    <div className="countdown-timer">
                        <div className="time-box">
                            <span className="time-value">{String(timeLeft.days).padStart(2, '0')}</span>
                            <span className="time-unit">DAY</span>
                        </div>
                        <span className="colon">:</span>
                        <div className="time-box">
                            <span className="time-value">{String(timeLeft.hours).padStart(2, '0')}</span>
                            <span className="time-unit">HRS</span>
                        </div>
                        <span className="colon">:</span>
                        <div className="time-box">
                            <span className="time-value">{String(timeLeft.minutes).padStart(2, '0')}</span>
                            <span className="time-unit">MIN</span>
                        </div>
                        <span className="colon">:</span>
                        <div className="time-box">
                            <span className="time-value">{String(timeLeft.seconds).padStart(2, '0')}</span>
                            <span className="time-unit">SEC</span>
                        </div>
                    </div>
                </div>

                <div className="promo-modal-footer">
                    <button className="promo-claim-btn">
                        Claim This Offer <i className="ti-arrow-right"></i>
                    </button>
                    <p className="promo-footer-note">
                        <i className="ti-info-alt"></i> Limited slots available. Offer valid 19th – 26th March only.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PromoModal;
