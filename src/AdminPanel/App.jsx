import React from 'react';
import { Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Services from './pages/Services';
import Bookings from './pages/Bookings';
import PopupSettings from './pages/PopupSettings';
import ManageTeam from './pages/ManageTeam';
import ManagePortfolio from './pages/ManagePortfolio';
import ManageBlogs from './pages/ManageBlogs';
import ManageAboutSection from './pages/ManageAboutSection';
import ManageContacts from './pages/ManageContacts';
import ManageFooter from './pages/ManageFooter';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './index.css';

// Layout Component
const AdminLayout = ({ children }) => {
    const navigate = useNavigate();
    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('userInfo');
        navigate('/admin/login');
    };

    return (
        <div className="d-flex" style={{ minHeight: '100vh', backgroundColor: '#f1f5f9' }}>
            {/* Sidebar */}
            <div className="bg-dark text-white p-0 d-none d-md-block" style={{ width: '280px', backgroundColor: '#0f172a', borderRight: '1px solid rgba(255,255,255,0.05)' }}>
                <div className="p-4 mb-4 mt-2">
                    <h3 className="fw-bold text-white m-0 d-flex align-items-center">
                        <span className="p-2 bg-primary rounded-3 me-3 d-inline-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                            <i className="fa-solid fa-shield-halved fa-xs text-white"></i>
                        </span>
                        Hatbaliya
                    </h3>
                    <div className="small opacity-50 mt-2 ps-1">Admin Control Suite v2.0</div>
                </div>
                
                <nav className="nav flex-column px-3 gap-2">
                    <div className="text-uppercase small fw-bold opacity-25 mb-2 mt-3 px-3">Main Menu</div>
                    <Link to="/admin/dashboard" className="nav-link text-white sidebar-link rounded-3 px-3 py-3 d-flex align-items-center">
                        <i className="fa-solid fa-gauge-high me-3 opacity-75"></i> Dashboard
                    </Link>
                    <Link to="/admin/services" className="nav-link text-white sidebar-link rounded-3 px-3 py-3 d-flex align-items-center">
                        <i className="fa-solid fa-laptop-code me-3 opacity-75"></i> Services
                    </Link>
                    <Link to="/admin/bookings" className="nav-link text-white sidebar-link rounded-3 px-3 py-3 d-flex align-items-center">
                        <i className="fa-solid fa-calendar-check me-3 opacity-75"></i> Bookings
                    </Link>
                    <Link to="/admin/popup-settings" className="nav-link text-white sidebar-link rounded-3 px-3 py-3 d-flex align-items-center">
                        <i className="fa-solid fa-window-restore me-3 opacity-75"></i> Popup Settings
                    </Link>
                    <Link to="/admin/manage-team" className="nav-link text-white sidebar-link rounded-3 px-3 py-3 d-flex align-items-center">
                        <i className="fa-solid fa-users me-3 opacity-75"></i> Manage Team
                    </Link>
                    <Link to="/admin/manage-portfolio" className="nav-link text-white sidebar-link rounded-3 px-3 py-3 d-flex align-items-center">
                        <i className="fa-solid fa-briefcase me-3 opacity-75"></i> Manage Portfolio
                    </Link>
                    <Link to="/admin/manage-blogs" className="nav-link text-white sidebar-link rounded-3 px-3 py-3 d-flex align-items-center">
                        <i className="fa-solid fa-blog me-3 opacity-75"></i> Manage Blogs
                    </Link>
                    <Link to="/admin/about-section" className="nav-link text-white sidebar-link rounded-3 px-3 py-3 d-flex align-items-center">
                        <i className="fa-solid fa-pen-fancy me-3 opacity-75"></i> About Section
                    </Link>
                    <Link to="/admin/manage-contacts" className="nav-link text-white sidebar-link rounded-3 px-3 py-3 d-flex align-items-center">
                        <i className="fa-solid fa-envelope me-3 opacity-75"></i> Messages
                    </Link>
                    <Link to="/admin/footer-settings" className="nav-link text-white sidebar-link rounded-3 px-3 py-3 d-flex align-items-center">
                        <i className="fa-solid fa-window-maximize me-3 opacity-75"></i> Footer Settings
                    </Link>
                    
                    <div className="mt-auto pt-5">
                      <div className="text-uppercase small fw-bold opacity-25 mb-2 px-3">Account</div>
                      <button onClick={handleLogout} className="nav-link text-danger border-0 bg-transparent text-start px-3 py-3 w-100 sidebar-link">
                          <i className="fa-solid fa-right-from-bracket me-3"></i> Logout
                      </button>
                    </div>
                </nav>
            </div>

            {/* Main Content */}
            <div className="flex-grow-1 d-flex flex-column" style={{ minWidth: 0 }}>
                <header className="bg-white border-bottom py-3 px-4 d-flex justify-content-between align-items-center sticky-top">
                    <div className="d-flex align-items-center">
                      <h5 className="m-0 fw-bold d-md-block d-none">Control Center</h5>
                      <h5 className="m-0 fw-bold text-primary d-md-none">Hatbaliya</h5>
                    </div>
                    <div className="d-flex align-items-center gap-3">
                        <div className="d-none d-md-flex align-items-center gap-2 me-4 px-3 py-1 bg-light rounded-pill">
                          <span className="dot bg-success" style={{ width: '8px', height: '8px', borderRadius: '50%' }}></span>
                          <span className="small fw-semibold text-muted">System Online</span>
                        </div>
                        <button className="btn btn-light rounded-circle p-2 d-md-none"><i className="fa-solid fa-bars"></i></button>
                        <div className="d-flex align-items-center gap-2">
                          <div className="text-end d-none d-sm-block">
                            <div className="fw-bold small">Admin User</div>
                            <div className="text-muted" style={{ fontSize: '10px' }}>Super Admin</div>
                          </div>
                          <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fw-bold" style={{ width: '40px', height: '40px' }}>A</div>
                        </div>
                    </div>
                </header>
                <div className="p-3 p-md-5 animate-up" style={{ overflowY: 'auto' }}>
                    {children}
                </div>
            </div>
        </div>
    );
};

// Protected Route Component
const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem('token');
    if (!token) return <Navigate to="/admin/login" />;
    return <AdminLayout>{children}</AdminLayout>;
};

function AdminApp() {
    return (
        <div className="admin-wrapper" style={{ fontFamily: 'Inter, sans-serif' }}>
            <Routes>
                <Route path="login" element={<Login />} />
                <Route path="dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                <Route path="services" element={<ProtectedRoute><Services /></ProtectedRoute>} />
                <Route path="bookings" element={<ProtectedRoute><Bookings /></ProtectedRoute>} />
                <Route path="popup-settings" element={<ProtectedRoute><PopupSettings /></ProtectedRoute>} />
                <Route path="manage-team" element={<ProtectedRoute><ManageTeam /></ProtectedRoute>} />
                <Route path="manage-portfolio" element={<ProtectedRoute><ManagePortfolio /></ProtectedRoute>} />
                <Route path="manage-blogs" element={<ProtectedRoute><ManageBlogs /></ProtectedRoute>} />
                <Route path="about-section" element={<ProtectedRoute><ManageAboutSection /></ProtectedRoute>} />
                <Route path="manage-contacts" element={<ProtectedRoute><ManageContacts /></ProtectedRoute>} />
                <Route path="footer-settings" element={<ProtectedRoute><ManageFooter /></ProtectedRoute>} />
                <Route path="/" element={<Navigate to="/admin/dashboard" />} />
                <Route path="*" element={<Navigate to="/admin/dashboard" />} />
            </Routes>
        </div>
    );
}

export default AdminApp;
