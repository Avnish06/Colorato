import React from 'react';
import { NavLink } from 'react-router-dom';

const AdminSidebar = () => {
    const menuItems = [
        { name: 'Dashboard', icon: 'fa-gauge-high', path: '/admin/dashboard' },
        { name: 'Hero Section', icon: 'fa-heading', path: '/admin/hero' },
        { name: 'Pop-up Settings', icon: 'fa-window-maximize', path: '/admin/popup' },
        { name: 'About Us', icon: 'fa-circle-info', path: '/admin/about' },
        { name: 'Services', icon: 'fa-gears', path: '/admin/services' },
        { name: 'Portfolio', icon: 'fa-images', path: '/admin/portfolio' },
        { name: 'Team', icon: 'fa-users', path: '/admin/team' },
        { name: 'Testimonials', icon: 'fa-quote-left', path: '/admin/testimonials' },
        { name: 'Blogs', icon: 'fa-newspaper', path: '/admin/blogs' },
        { name: 'Settings', icon: 'fa-sliders', path: '/admin/settings' },
    ];

    return (
        <div className="admin_sidebar bg-dark text-white vh-100 position-sticky top-0" style={{width: '280px'}}>
            <div className="p-4 border-bottom border-secondary mb-3">
                <h1 className="h4 fw-bold mb-0 text-primary">Colorato <span className="text-white">Admin</span></h1>
            </div>
            <nav className="px-3">
                <ul className="nav flex-column gap-1">
                    {menuItems.map((item, index) => (
                        <li className="nav-item" key={index}>
                            <NavLink 
                                to={item.path} 
                                className={({ isActive }) => `nav-link d-flex align-items-center gap-3 p-3 rounded-3 transition-all ${isActive ? 'bg-primary text-white' : 'text-secondary hover-bg-secondary'}`}
                            >
                                <i className={`fa-solid ${item.icon} fs-5`}></i>
                                <span className="fw-medium">{item.name}</span>
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
            <div className="mt-auto p-4 border-top border-secondary">
                <NavLink to="/admin/login" onClick={() => localStorage.removeItem('adminAuth')} className="nav-link text-danger d-flex align-items-center gap-3">
                    <i className="fa-solid fa-right-from-bracket fs-5"></i>
                    <span className="fw-medium">Logout</span>
                </NavLink>
            </div>
        </div>
    );
};

export default AdminSidebar;
