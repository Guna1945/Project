// freelancer-marketplace-frontend/src/pages/ClientDashboard.jsx

import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ClientDashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [clientRequests, setClientRequests] = useState([]); 
    const [loading, setLoading] = useState(true);

    // ... (getStatusClass function)

    const fetchClientRequests = useCallback(async () => {
        // ... (API call to fetch client requests)
    }, [user]); 

    // 🌟 CORE FEATURE: Payment Simulation 🌟
    const handlePayment = async (requestId) => {
        const transactionId = 'TXN-' + Math.random().toString(36).substring(2, 12).toUpperCase();
        
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.put(`http://localhost:5000/api/requests/${requestId}/payment`, { transactionId }, config);
            alert(`Payment successful! Transaction ID: ${transactionId}`);
            fetchClientRequests(); 
        } catch (err) {
            alert('Payment processing failed. Check console.');
        }
    };


    useEffect(() => {
        if (!user || user.role !== 'Client') {
            navigate('/login');
            return;
        }
        // ... (fetch services and requests)
    }, [user, navigate]);
    

    if (loading) return <div>Loading Client Dashboard...</div>;

    return (
        <div className="container mt-5">
            <h2 className="text-center text-primary">👋 Client Dashboard</h2>
            {/* ... (Request mapping logic) ... */}
            
            <div className="row">
                {clientRequests.map(request => (
                    // ... (Card Structure)
                    <div className="card-body" key={request._id}>
                        {request.status === 'Accepted' && (
                            <button 
                                className="btn btn-success w-100"
                                onClick={() => handlePayment(request._id)}
                            >
                                💰 Proceed to Payment
                            </button>
                        )}
                        {request.status === 'Paid' && (
                            <p className="text-primary small mt-2">Payment Completed! (Txn: {request.transactionId})</p>
                        )}
                    </div>
                ))}
            </div>
            {/* ... (Available services section) ... */}
        </div>
    );
};

export default ClientDashboard;