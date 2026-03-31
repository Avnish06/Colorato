import React, { useEffect, useState } from 'react';
import api from '../api/api';
import { toast } from 'react-toastify';

const Bookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchBookings = async () => {
        try {
            const { data } = await api.get('/bookings');
            setBookings(data);
        } catch (error) {
            toast.error('Failed to fetch bookings');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    const handleStatusUpdate = async (id, status) => {
        try {
            await api.put(`/bookings/${id}/status`, { status });
            toast.success(`Booking ${status}`);
            fetchBookings();
        } catch (error) {
            toast.error('Update failed');
        }
    };

    return (
        <div className="container-fluid py-4">
            <h1 className="fw-bold mb-4">Manage Bookings</h1>

            {loading ? (
                <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>
            ) : (
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="table-light">
                                <tr>
                                    <th className="ps-4">Client Info</th>
                                    <th>Service</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                    <th className="text-end pe-4">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {bookings.map((booking) => (
                                    <tr key={booking._id}>
                                        <td className="ps-4">
                                            <div className="fw-bold">{booking.user?.name}</div>
                                            <div className="small text-muted">{booking.user?.email}</div>
                                        </td>
                                        <td>
                                            <div className="fw-bold text-primary">{booking.service?.title}</div>
                                            <div className="small text-muted">₹{booking.service?.price}</div>
                                        </td>
                                        <td>{new Date(booking.bookingDate).toLocaleDateString()}</td>
                                        <td>
                                            <span className={`badge rounded-pill px-3 py-2 ${
                                                booking.status === 'confirmed' ? 'bg-success' : 
                                                booking.status === 'pending' ? 'bg-warning text-dark' : 
                                                booking.status === 'completed' ? 'bg-info' : 'bg-danger'
                                            }`}>
                                                {booking.status.toUpperCase()}
                                            </span>
                                        </td>
                                        <td className="text-end pe-4">
                                            <div className="btn-group">
                                                <button className="btn btn-sm btn-outline-success" onClick={() => handleStatusUpdate(booking._id, 'confirmed')} disabled={booking.status === 'confirmed'}>Confirm</button>
                                                <button className="btn btn-sm btn-outline-info" onClick={() => handleStatusUpdate(booking._id, 'completed')} disabled={booking.status === 'completed'}>Complete</button>
                                                <button className="btn btn-sm btn-outline-danger" onClick={() => handleStatusUpdate(booking._id, 'cancelled')} disabled={booking.status === 'cancelled'}>Cancel</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {bookings.length === 0 && (
                                    <tr>
                                        <td colSpan="5" className="text-center py-5 text-muted">No bookings found in the system.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Bookings;
