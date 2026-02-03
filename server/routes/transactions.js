const express = require('express');
const { transfer, getTransactions } = require('../controllers/transactions');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect); // Protect all routes

router.post('/transfer', transfer);
router.get('/', getTransactions);

module.exports = router;
