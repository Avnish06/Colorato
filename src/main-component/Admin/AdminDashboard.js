import React from 'react';
import AdminLayout from './AdminLayout';

const AdminDashboard = () => {
    const stats = [
        { label: 'Total Pages', value: '24', icon: 'fa-file-lines', color: 'text-primary' },
        { label: 'Team Members', value: '18', icon: 'fa-users', color: 'text-success' },
        { label: 'Active Services', value: '12', icon: 'fa-gears', color: 'text-warning' },
        { label: 'Contact Requests', value: '45', icon: 'fa-envelope-open-text', color: 'text-info' },
    ];

    return (
        <AdminLayout title="Dashboard Overview">
            <div className="row g-4 mb-5">
                {stats.map((stat, index) => (
                    <div className="col-lg-3 col-md-6" key={index}>
                        <div className="admin_card card border-0 shadow-sm p-4 h-100">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <div className={`icon_box ${stat.color} bg-light p-3 rounded-circle`}>
                                    <i className={`fa-solid ${stat.icon} fs-4`}></i>
                                </div>
                                <span className="badge bg-success bg-opacity-10 text-success fw-bold">+12%</span>
                            </div>
                            <h3 className="h1 fw-bold mb-1">{stat.value}</h3>
                            <p className="text-muted mb-0 fw-medium">{stat.label}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="row g-4">
                <div className="col-lg-8">
                    <div className="admin_card card border-0 shadow-sm p-4 h-100">
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <h4 className="fw-bold mb-0">Recent Activity</h4>
                            <button className="btn btn-sm btn-outline-primary rounded-pill px-3">View All</button>
                        </div>
                        <ul className="list-unstyled mb-0 d-flex flex-column gap-4">
                            {[1, 2, 3, 4].map((item) => (
                                <li key={item} className="d-flex gap-3 align-items-start border-bottom pb-3">
                                    <div className="activity_dot bg-primary rounded-circle mt-1" style={{width: '12px', height: '12px'}}></div>
                                    <div className="activity_content flex-grow-1">
                                        <p className="mb-1 fw-bold text-dark">About Us Section Updated</p>
                                        <p className="text-muted small mb-0">Changes saved by Aashu Sharma • 2 hours ago</p>
                                    </div>
                                    <button className="btn btn-link text-primary p-0 text-decoration-none">Review</button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                <div className="col-lg-4">
                    <div className="admin_card card border-0 shadow-sm p-4 mb-4">
                        <h4 className="fw-bold mb-4">System Health</h4>
                        <div className="d-flex flex-column gap-4">
                            <div>
                                <div className="d-flex justify-content-between mb-2">
                                    <span className="fw-medium text-muted">Storage Usage</span>
                                    <span className="fw-bold text-dark">65%</span>
                                </div>
                                <div className="progress" style={{height: '8px'}}>
                                    <div className="progress-bar bg-primary" style={{width: '65%'}}></div>
                                </div>
                            </div>
                            <div>
                                <div className="d-flex justify-content-between mb-2">
                                    <span className="fw-medium text-muted">API Uptime</span>
                                    <span className="fw-bold text-dark">99.9%</span>
                                </div>
                                <div className="progress" style={{height: '8px'}}>
                                    <div className="progress-bar bg-success" style={{width: '99%'}}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="admin_card card border-0 bg-primary text-white p-4">
                        <h4 className="fw-bold mb-3 text-white">Need Help?</h4>
                        <p className="opacity-75 small mb-4">Contact our technical support for any issues with the admin panel.</p>
                        <button className="btn btn-light text-primary fw-bold w-100 py-3 rounded-pill shadow-sm">Get Support</button>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default AdminDashboard;
