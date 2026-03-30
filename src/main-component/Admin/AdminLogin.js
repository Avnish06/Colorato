import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const AdminLogin = () => {
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        // Simple mock authentication
        if (password === 'admin123') {
            localStorage.setItem('adminAuth', 'true');
            toast.success('Login Successful!');
            navigate('/admin/dashboard');
        } else {
            toast.error('Invalid Credentials');
        }
    };

    return (
        <div className="admin_login_wrap min-vh-100 bg-light d-flex align-items-center justify-content-center p-4">
            <div className="card border-0 shadow-lg p-5" style={{maxWidth: '450px', width: '100%', borderRadius: '20px'}}>
                <div className="text-center mb-5">
                    <h2 className="fw-bold text-primary mb-2">Admin Login</h2>
                    <p className="text-muted">Enter credentials to access Colorato Admin Panel</p>
                </div>
                <form onSubmit={handleLogin} className="d-flex flex-column gap-4">
                    <div className="form_group">
                        <label className="form-label fw-bold small text-uppercase tracking-wider text-muted">Email Address</label>
                        <input type="email" value="support@coloratoglobal.com" disabled className="form-control admin_input bg-light border-0" />
                    </div>
                    <div className="form_group">
                        <label className="form-label fw-bold small text-uppercase tracking-wider text-muted">Secret Password</label>
                        <input 
                            type="password" 
                            className="form-control admin_input" 
                            placeholder="Enter password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-primary admin_btn_primary w-100 shadow-lg mt-3 py-3 rounded-pill fw-bold">
                        Secure Authentication
                    </button>
                    <p className="text-center small text-muted mt-2">
                        <i className="fa-solid fa-shield-halved me-2"></i>
                        Encrypted End-to-End Session
                    </p>
                </form>
            </div>
        </div>
    );
};

export default AdminLogin;
