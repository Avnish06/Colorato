import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';
import { toast } from 'react-toastify';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await api.post('/auth/login', { email, password });
            if (data.role !== 'admin') {
                toast.error('Access denied. Admin only.');
                setLoading(false);
                return;
            }
            localStorage.setItem('token', data.token);
            localStorage.setItem('userInfo', JSON.stringify(data));
            toast.success('Login successful!');
            navigate('/dashboard');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container d-flex justify-content-center align-items-center vh-100">
            <div className="card shadow-lg p-4" style={{ maxWidth: '400px', width: '100%', borderRadius: '15px' }}>
                <div className="text-center mb-4">
                    <h2 className="fw-bold text-primary">Admin Portal</h2>
                    <p className="text-muted">Enter your credentials to continue</p>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Email Address</label>
                        <input 
                            type="email" 
                            className="form-control rounded-pill px-3" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            required 
                            placeholder="avnishkr.mbd@gmail.com"
                        />
                    </div>
                    <div className="mb-4">
                        <label className="form-label">Password</label>
                        <input 
                            type="password" 
                            className="form-control rounded-pill px-3" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            required 
                            placeholder="••••••"
                        />
                    </div>
                    <button 
                        type="submit" 
                        className="btn btn-primary w-100 rounded-pill py-2 fw-bold" 
                        disabled={loading}
                    >
                        {loading ? 'Logging in...' : 'Login Now'}
                    </button>
                </form>
                <div className="mt-4 text-center small text-muted">
                    &copy; 2025 Hatbaliya Technologies
                </div>
            </div>
        </div>
    );
};

export default Login;
