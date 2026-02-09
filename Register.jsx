// Example: src/pages/Register.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'Client' });
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Your backend API endpoint for registration
            const response = await axios.post('http://localhost:5000/api/auth/register', formData);
            
            // Assume the backend returns the user object with role and a JWT token
            const userData = response.data.user; 
            login(userData); // Log the user in immediately after successful registration
            
            // Redirect based on role
            navigate(userData.role === 'Freelancer' ? '/freelancer/dashboard' : '/client/dashboard');

        } catch (error) {
            console.error('Registration failed:', error.response ? error.response.data : error.message);
            alert('Registration failed. Please check your information.');
        }
    };

    return (
        <div className="container">
            <h2>Register</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" name="name" placeholder="Name" onChange={handleChange} required />
                <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
                <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
                
                <label>Register as:</label>
                <select name="role" onChange={handleChange} value={formData.role}>
                    <option value="Client">Client</option>
                    <option value="Freelancer">Freelancer</option>
                </select>

                <button type="submit">Register</button>
            </form>
            <p>Already have an account? <Link to="/login">Login here</Link></p>
        </div>
    );
};

export default Register;

// **Login.jsx will be similar, but will call http://localhost:5000/api/auth/login and handle role-based redirect.**