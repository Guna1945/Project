// src/components/ServiceCard.jsx

import React from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext'; // To get the logged-in client's ID

const ServiceCard = ({ service, onServiceRequested }) => {
    // We only need the user's ID to tag the request
    const { user } = useAuth(); 

    const handleRequestService = async () => {
        if (!user || user.role !== 'Client') {
            alert('Please log in as a Client to request a service.');
            return;
        }

        if (window.confirm(`Are you sure you want to request "${service.title}" for $${service.price}?`)) {
            try {
                const requestData = {
                    serviceId: service._id,
                    freelancerId: service.freelancerId,
                    price: service.price,
                    // clientId is derived from the token on the backend (req.user._id)
                };

                // The token is automatically sent via the requestRoutes.js protected POST endpoint
                const res = await axios.post('http://localhost:5000/api/requests', requestData, {
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                });

                if (res.status === 201) {
                    alert('Service request sent successfully! The freelancer has been notified.');
                    // Optional: You can trigger a state update in the parent dashboard here
                    if (onServiceRequested) {
                        onServiceRequested(service._id);
                    }
                }
            } catch (error) {
                console.error('Error requesting service:', error);
                alert('Failed to send request. Ensure the backend is running and you are logged in as a Client.');
            }
        }
    };

    return (
        <div className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
                <div className="card-body d-flex flex-column">
                    <h5 className="card-title text-primary">{service.title}</h5>
                    <p className="card-text text-muted small">{service.category}</p>
                    <p className="card-text flex-grow-1">{service.description.substring(0, 100)}...</p>
                    
                    <div className="mt-2 pt-2 border-top">
                        <p className="mb-1">
                            <strong>Freelancer:</strong> {service.freelancerName || 'N/A'}
                        </p>
                        <h4 className="text-success mb-3">
                            ${service.price}
                        </h4>
                        
                        {/* Only show button if user is a Client */}
                        {user && user.role === 'Client' && (
                            <button 
                                className="btn btn-primary w-100"
                                onClick={handleRequestService}
                            >
                                Request Service
                            </button>
                        )}
                        {(!user || user.role === 'Freelancer') && (
                            <button disabled className="btn btn-secondary w-100">
                                Log in as Client to Request
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServiceCard; // <-- Essential default export