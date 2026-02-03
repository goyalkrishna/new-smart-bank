const Account = require('../models/Account');
const Transaction = require('../models/Transaction');

// @desc    Transfer money
// @route   POST /api/transactions/transfer
// @access  Private
exports.transfer = async (req, res) => {
    try {
        const { senderAccountId, receiverAccountNumber, amount } = req.body;

        if (amount <= 0) {
            return res.status(400).json({ success: false, message: 'Amount must be positive' });
        }

        // 1. Get Sender Account
        const senderAccount = await Account.findById(senderAccountId);
        if (!senderAccount) {
            return res.status(404).json({ success: false, message: 'Sender account not found' });
        }

        // Check ownership
        if (senderAccount.user.toString() !== req.user.id) {
            return res.status(401).json({ success: false, message: 'Unauthorized access to account' });
        }

        // 2. Check Balance
        if (senderAccount.balance < amount) {
            return res.status(400).json({ success: false, message: 'Insufficient funds' });
        }

        // 3. Get Receiver Account
        const receiverAccount = await Account.findOne({ accountNumber: receiverAccountNumber });
        if (!receiverAccount) {
            return res.status(404).json({ success: false, message: 'Receiver account not found' });
        }

        if (senderAccount._id.toString() === receiverAccount._id.toString()) {
            return res.status(400).json({ success: false, message: 'Cannot transfer to the same account' });
        }

        // 4. Perform Transfer (Manual Two-Phase Commit simulation for Standalone Mongo)
        // In production with Replica Set, use session.startTransaction()

        senderAccount.balance -= Number(amount);
        receiverAccount.balance += Number(amount);

        await senderAccount.save();
        try {
            await receiverAccount.save();
        } catch (err) {
            // Rollback sender if receiver fails
            senderAccount.balance += Number(amount);
            await senderAccount.save();
            throw err;
        }

        // 5. Create Transaction Record
        const transaction = await Transaction.create({
            sender: senderAccount._id,
            receiver: receiverAccount._id,
            amount: amount,
            status: 'completed'
        });

        res.status(200).json({
            success: true,
            data: transaction,
            message: 'Transfer successful'
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Transfer failed', error: error.message });
    }
};

// @desc    Get transaction history
// @route   GET /api/transactions
// @access  Private
exports.getTransactions = async (req, res) => {
    try {
        // Find all accounts for user
        const accounts = await Account.find({ user: req.user.id });
        const accountIds = accounts.map(acc => acc._id);

        // Find transactions where sender OR receiver is in accountIds
        const transactions = await Transaction.find({
            $or: [
                { sender: { $in: accountIds } },
                { receiver: { $in: accountIds } }
            ]
        })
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
