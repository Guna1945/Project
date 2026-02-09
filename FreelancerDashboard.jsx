// freelancer-marketplace-frontend/src/pages/FreelancerDashboard.jsx

import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';


const FreelancerDashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [clientRequests, setClientRequests] = useState([]); 
    const [loading, setLoading] = useState(true);

    // ... (getStatusClass and fetch requests/services logic)

    // 🌟 CORE FEATURE: Handle Accept/Reject status update 🌟
    const handleUpdateStatus = async (requestId, newStatus) => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.put(`http://localhost:5000/api/requests/${requestId}/status`, { status: newStatus }, config);
            fetchFreelancerRequests(); 
        } catch (err) {
            alert('Failed to update status. Check console.');
        }
    };
    
    useEffect(() => {
        if (!user || user.role !== 'Freelancer') {
            navigate('/login');
            return;
        }
        // ... (fetch services and requests)
    }, [user, navigate]);


    if (loading) return <div>Loading Freelancer Dashboard...</div>;

    return (
        <div className="container mt-5">
            <h2 className="text-center text-success">👋 Freelancer Dashboard</h2>
            {/* ... (Add service button) ... */}

            <hr className="my-5" />
            <h3 className="mb-4">Client Requests ({clientRequests.length})</h3>
            <div className="row">
                {clientRequests.map(request => (
                    // ... (Card Structure)
                    <div className="card-body" key={request._id}>
                        {request.status === 'Pending' && (
                            <div className="d-flex justify-content-between">
                                <button className="btn btn-success btn-sm me-2" onClick={() => handleUpdateStatus(request._id, 'Accepted')}>✅ Accept</button>
                                <button className="btn btn-danger btn-sm" onClick={() => handleUpdateStatus(request._id, 'Rejected')}>❌ Reject</button>
                            </div>
                        )}
                        {request.status === 'Paid' && (
                            <p className="text-primary small mt-2">Payment **Completed**! (Txn: {request.transactionId})</p>
                        )}
                    </div>
                ))}
            </div>
            {/* ... (My Services section with delete logic) ... */}
        </div>
    );
};

export default FreelancerDashboard;