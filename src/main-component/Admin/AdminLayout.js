import React from 'react';
import AdminSidebar from './AdminSidebar';
import '../../css/admin.css';

const AdminLayout = ({ children, title }) => {
    return (
        <div className="admin_wrapper d-flex">
            <AdminSidebar />
            <div className="admin_main_content flex-grow-1 bg-light min-vh-100">
                <header className="admin_header bg-white shadow-sm px-4 py-3 d-flex justify-content-between align-items-center">
                    <h2 className="h4 fw-bold mb-0 text-dark">{title}</h2>
                    <div className="admin_user_profile d-flex align-items-center gap-3">
                        <span className="fw-medium text-muted">Aashu Sharma</span>
                        <div className="avatar bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" style={{width: '40px', height: '40px'}}>
                            AS
                        </div>
                    </div>
                </header>
                <div className="p-4">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default AdminLayout;
