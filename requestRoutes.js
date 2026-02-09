// freelancer-marketplace-backend/routes/requestRoutes.js

const express = require('express');
const { protect, freelancer, client } = require('../middleware/authMiddleware');
const Request = require('../models/Request'); 
const router = express.Router();

// ... (other request routes like POST /api/requests)

// GET: Requests for a specific client (Client Dashboard)
router.get('/client/:id', protect, client, async (req, res) => {
    // ... (complete implementation from previous response)
});

// GET: Requests for a specific freelancer (Freelancer Dashboard)
router.get('/freelancer/:id', protect, freelancer, async (req, res) => {
    // ... (complete implementation from previous response)
});

// PUT: Freelancer updates status (Accept/Reject)
router.put('/:requestId/status', protect, freelancer, async (req, res) => {
    // ... (complete implementation from previous response)
});

// PUT: Client completes payment (Updates status to 'Paid' and adds transaction ID)
router.put('/:requestId/payment', protect, client, async (req, res) => {
    const { transactionId } = req.body;
    try {
        const request = await Request.findOneAndUpdate(
            { _id: req.params.requestId, clientId: req.user._id, status: 'Accepted' },
            { status: 'Paid', transactionId },
            { new: true }
        );
        res.json(request);
    } catch (error) {
        res.status(500).json({ message: 'Error processing payment.' });
    }
});

module.exports = router;