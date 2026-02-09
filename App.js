// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header'; // <-- Default export assumed
import { useAuth } from './context/AuthContext'; // <-- Named export assumed

// Import all Page Components (assuming they are ALL default exports)
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ClientDashboard from './pages/ClientDashboard';
import FreelancerDashboard from './pages/FreelancerDashboard';
import AddService from './pages/AddService';
import Payment from './pages/Payment';

// Component for protected routes
const ProtectedRoute = ({ element: Element, allowedRole, ...rest }) => {
    const { user } = useAuth();

    if (!user) {
        // Not logged in: Redirect to login
        return <Navigate to="/login" replace />;
    }

    if (allowedRole && user.role !== allowedRole) {
        // Logged in but wrong role: Redirect to home or their own dashboard
        return <Navigate to="/" replace />;
    }

    // Access granted
    return <Element {...rest} />;
};


function App() {
    return (
        <Router>
            <Header /> {/* Header should be outside the Routes */}
            <div className="container mt-4">
                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    {/* Client Protected Routes */}
                    <Route 
                        path="/client/dashboard" 
                        element={<ProtectedRoute element={ClientDashboard} allowedRole="Client" />} 
                    />
                    <Route 
                        path="/client/payment/:requestId" 
                        element={<ProtectedRoute element={Payment} allowedRole="Client" />} 
                    />

                    {/* Freelancer Protected Routes */}
                    <Route 
                        path="/freelancer/dashboard" 
                        element={<ProtectedRoute element={FreelancerDashboard} allowedRole="Freelancer" />} 
                    />
                    <Route 
                        path="/freelancer/add-service" 
                        element={<ProtectedRoute element={AddService} allowedRole="Freelancer" />} 
                    />

                    {/* Fallback route */}
                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;