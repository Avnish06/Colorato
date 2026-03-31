import React, { useEffect, useState } from 'react';
import api from '../api/api';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const [stats, setStats] = useState({ services: 0, bookings: 0 });
    const [recentBookings, setRecentBookings] = useState([]);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const servicesRes = await api.get('/services');
                const bookingsRes = await api.get('/bookings');
                setStats({
                    services: servicesRes.data.length,
                    bookings: bookingsRes.data.length
                });
                setRecentBookings(bookingsRes.data.slice(0, 5));
            } catch (error) {
                console.error('Error fetching dashboard data', error);
            }
        };
        fetchDashboardData();
    }, []);

    return (
        <div className="container-fluid">
            <div className="row mb-5 align-items-end">
                <div className="col-md-8">
                    <div className="small text-primary fw-bold text-uppercase mb-2">Overview</div>
                    <h1 className="fw-black display-5 mb-1" style={{ fontWeight: 900 }}>Admin Dashboard</h1>
                    <p className="text-muted lead m-0">Welcome back! Here's what's happening with Hatbaliya today.</p>
                </div>
                <div className="col-md-4 text-md-end d-none d-md-block">
                  <div className="p-3 bg-white rounded-4 shadow-sm d-inline-block">
                    <div className="small text-muted mb-1">Today's Date</div>
                    <div className="fw-bold">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
                  </div>
                </div>
            </div>

            <div className="row g-4 mb-5">
                <div className="col-md-6 col-lg-4 animate-up delay-1">
                    <div className="card stat-card stat-card-blue p-4 text-white h-100 border-0 shadow-lg">
                        <div className="d-flex justify-content-between align-items-start mb-4">
                            <div className="stat-icon-bg">
                                <i className="fa-solid fa-laptop-code fa-2x"></i>
                            </div>
                            <div className="text-end">
                                <i className="fa-solid fa-arrow-up-right opacity-50"></i>
                            </div>
                        </div>
                        <h6 className="text-uppercase opacity-75 small fw-black ls-1 mb-2">Total Services</h6>
                        <h2 className="display-4 fw-black m-0 lh-1">{stats.services}</h2>
                    </div>
                </div>
                <div className="col-md-6 col-lg-4 animate-up delay-2">
                    <div className="card stat-card stat-card-orange p-4 text-white h-100 border-0 shadow-lg">
                        <div className="d-flex justify-content-between align-items-start mb-4">
                            <div className="stat-icon-bg">
                                <i className="fa-solid fa-calendar-check fa-2x"></i>
                            </div>
                            <div className="text-end">
                                <i className="fa-solid fa-arrow-up-right opacity-50"></i>
                            </div>
                        </div>
                        <h6 className="text-uppercase opacity-75 small fw-black ls-1 mb-2">Total Bookings</h6>
                        <h2 className="display-4 fw-black m-0 lh-1">{stats.bookings}</h2>
                    </div>
                </div>
                <div className="col-lg-4 d-lg-block d-none">
                  <div className="card glass-card p-4 rounded-5 h-100 d-flex flex-column justify-content-center border-0">
                    <div className="text-center">
                      <div className="p-3 bg-primary bg-opacity-10 rounded-circle d-inline-block mb-3">
                        <i className="fa-solid fa-bolt text-primary fa-xl"></i>
                      </div>
                      <h5 className="fw-bold mb-2">System Healthy</h5>
                      <p className="small text-muted mb-0">All systems are running smoothly. No issues reported in the last 24 hours.</p>
                    </div>
                  </div>
                </div>
            </div>

            <div className="row">
                <div className="col-lg-8 animate-up delay-2">
                    <div className="card glass-card border-0 rounded-5 p-4 shadow-sm overflow-hidden">
                        <div className="d-flex justify-content-between align-items-center mb-5 px-2 pt-2">
                            <div>
                              <h4 className="fw-bold m-0">Recent Bookings</h4>
                              <p className="small text-muted m-0">Top 5 recent customer inquiries</p>
                            </div>
                            <Link to="/bookings" className="btn btn-sm btn-primary rounded-pill px-4 py-2 fw-bold shadow-sm">View All</Link>
                        </div>
                        <div className="table-responsive">
                            <table className="table premium-table table-hover align-middle mb-0">
                                <thead className="table-light">
                                    <tr>
                                        <th className="ps-4">Service Name</th>
                                        <th>Client</th>
                                        <th>Inquiry Date</th>
                                        <th className="pe-4 text-center">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentBookings.map((booking) => (
                                        <tr key={booking._id}>
                                            <td className="ps-4">
                                              <div className="d-flex align-items-center">
                                                <div className="p-2 bg-light rounded-3 me-3 text-primary">
                                                  <i className="fa-solid fa-tag fa-sm"></i>
                                                </div>
                                                <span className="fw-bold text-dark">{booking.service?.title || 'General Inquiry'}</span>
                                              </div>
                                            </td>
                                            <td>
                                              <div className="fw-semibold">{booking.user?.name || 'Anonymous'}</div>
                                              <div className="text-muted small">{booking.user?.email || ''}</div>
                                            </td>
                                            <td>
                                              <div className="fw-medium text-muted">{new Date(booking.bookingDate).toLocaleDateString()}</div>
                                            </td>
                                            <td className="pe-4 text-center">
                                                <span className={`badge rounded-pill px-3 py-2 ${
                                                    booking.status === 'confirmed' ? 'badge-confirmed' : 
                                                    booking.status === 'pending' ? 'badge-pending' : 'bg-light text-muted'
                                                }`}>
                                                    {booking.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                    {recentBookings.length === 0 && (
                                        <tr>
                                            <td colSpan="4" className="text-center py-5 text-muted fst-italic">No recent bookings found.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 animate-up delay-2 mt-4 mt-lg-0">
                    <div className="card glass-card border-0 rounded-5 p-4 h-100 shadow-sm">
                        <h4 className="fw-bold mb-4">Quick Actions</h4>
                        <div className="d-grid gap-4">
                            <Link to="/services" className="action-card">
                                <div className="d-flex align-items-center gap-3 mb-2">
                                  <div className="p-2 bg-primary bg-opacity-10 rounded-pill"><i className="fa-solid fa-server text-primary"></i></div>
                                  <div className="fw-bold text-dark">Manage Services</div>
                                </div>
                                <div className="small text-muted">Update your agency catalog and descriptions.</div>
                            </Link>
                            <Link to="/bookings" className="action-card">
                                <div className="d-flex align-items-center gap-3 mb-2">
                                  <div className="p-2 bg-success bg-opacity-10 rounded-pill"><i className="fa-solid fa-calendar-alt text-success"></i></div>
                                  <div className="fw-bold text-dark">Manage Bookings</div>
                                </div>
                                <div className="small text-muted">Review and confirm customer inquiries.</div>
                            </Link>
                            <div className="p-4 bg_orange_premium bg-opacity-10 rounded-4 mt-2">
                              <h6 className="fw-bold text-dark mb-1 d-flex align-items-center">
                                <i className="fa-solid fa-lightbulb text-warning me-2"></i> Admin Tip
                              </h6>
                              <p className="mb-0 text-muted" style={{ fontSize: '11px' }}>Keep your services updated to provide accurate information to potential clients.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
