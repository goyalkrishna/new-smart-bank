const User = require('../models/User');
const Account = require('../models/Account');
const Transaction = require('../models/Transaction');
const AdminLog = require('../models/AdminLog');

// Helper to create log
const createLog = async (adminId, action, targetId, details) => {
    try {
        await AdminLog.create({
            adminId,
            action,
            targetId: targetId.toString(),
            details
        });
    } catch (err) {
        console.error('Error creating admin log:', err.message);
    }
};

// @desc    Toggle user status (Active/Frozen/Blocked)
// @route   PATCH /api/admin/users/:id/status
// @access  Private/Admin
exports.updateUserStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        const oldStatus = user.status;
        user.status = status;
        await user.save();

        await createLog(req.user.id, 'UPDATE_STATUS', user._id, `Changed status from ${oldStatus} to ${status}`);

        res.status(200).json({ success: true, data: user });
    } catch (error) {
        console.error('Update User Status Error:', error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Approve KYC
// @route   POST /api/admin/kyc/approve
// @access  Private/Admin
exports.approveKYC = async (req, res) => {
    try {
        const { userId } = req.body;
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        user.kycStatus = 'approved';
        await user.save();

        await createLog(req.user.id, 'APPROVE_KYC', user._id, 'KYC Approved');

        res.status(200).json({ success: true, data: user, message: 'KYC Approved' });
    } catch (error) {
        console.error('Approve KYC Error:', error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Reject KYC
// @route   POST /api/admin/kyc/reject
// @access  Private/Admin
exports.rejectKYC = async (req, res) => {
    try {
        const { userId, reason } = req.body;
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        user.kycStatus = 'rejected';
        await user.save();

        await createLog(req.user.id, 'REJECT_KYC', user._id, `KYC Rejected. Reason: ${reason}`);

        res.status(200).json({ success: true, data: user, message: 'KYC Rejected' });
    } catch (error) {
        console.error('Reject KYC Error:', error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get System Stats
// @route   GET /api/admin/stats
// @access  Private/Admin
exports.getStats = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments({ role: 'user' });
        const totalTransactions = await Transaction.countDocuments();

        // Calculate total volume
        const result = await Transaction.aggregate([
            { $group: { _id: null, totalVolume: { $sum: "$amount" } } }
        ]);
        const totalVolume = result.length > 0 ? result[0].totalVolume : 0;

        res.status(200).json({
            success: true,
            data: {
                totalUsers,
                totalTransactions,
                totalVolume
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get Audit Logs
// @route   GET /api/admin/logs
// @access  Private/Admin
exports.getLogs = async (req, res) => {
    try {
        const logs = await AdminLog.find()
            .populate('adminId', 'name email')
            .sort({ timestamp: -1 });

        res.status(200).json({
            success: true,
            count: logs.length,
            data: logs
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get All Transactions
// @route   GET /api/admin/transactions
// @access  Private/Admin
exports.getAllTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find()
            .populate('sender', 'accountNumber')
            .populate('receiver', 'accountNumber')
            .sort({ timestamp: -1 });

        res.status(200).json({
            success: true,
            count: transactions.length,
            data: transactions
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
