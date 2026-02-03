const express = require('express');
const {
    updateUserStatus,
    approveKYC,
    rejectKYC,
    getStats,
    getLogs,
    getAllTransactions
} = require('../controllers/admin');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Apply protection and admin authorization to all routes
router.use(protect);
router.use(authorize('admin'));

router.patch('/users/:id/status', updateUserStatus);
router.post('/kyc/approve', approveKYC);
router.post('/kyc/reject', rejectKYC);
router.get('/stats', getStats);
router.get('/logs', getLogs);
router.get('/transactions', getAllTransactions);

module.exports = router;
