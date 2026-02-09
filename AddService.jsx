// src/pages/AddService.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const AddService = () => {
    const [service, setService] = useState({ title: '', description: '', price: '', category: '' });
    const { user } = useAuth(); // Get user details (including freelancer ID)

    const handleChange = (e) => {
        setService({ ...service, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Add freelancerId to the service object
            const serviceData = { ...service, freelancerId: user.id }; 

            // API call to add the service
            await axios.post('http://localhost:5000/api/services', serviceData, {
                headers: { Authorization: `Bearer ${user.token}` }
            });
            
            alert('Service added successfully!');
            setService({ title: '', description: '', price: '', category: '' }); // Clear form

        } catch (error) {
            console.error('Error adding service:', error);
            alert('Failed to add service. Please try again.');
        }
    };

    return (
        <div className="container">
            <h2>Add New Service</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" name="title" placeholder="Service Title" value={service.title} onChange={handleChange} required />
                <textarea name="description" placeholder="Description of your service" value={service.description} onChange={handleChange} required></textarea>
                <input type="number" name="price" placeholder="Price ($)" value={service.price} onChange={handleChange} required />
                <input type="text" name="category" placeholder="Category (e.g., Web Design, Writing)" value={service.category} onChange={handleChange} required />
                <button type="submit">Publish Service</button>
            </form>
        </div>
    );
};

export default AddService;