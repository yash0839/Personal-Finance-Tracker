
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  addTransaction,
  getTransactions,
  getTransactionById,
  updateTransaction,
  deleteTransaction,
  getTransactionSummary,
} = require("../controllers/transactionController");

// Protect all transaction routes
router.use(protect);

// Add transaction
router.post("/", addTransaction);

// Get all transactions
router.get("/", getTransactions);

// Financial summary (must come before /:id)
router.get("/summary", getTransactionSummary);

// Get single transaction
router.get("/:id", getTransactionById);

// Update transaction
router.put("/:id", updateTransaction);

// Delete transaction
router.delete("/:id", deleteTransaction);

module.exports = router;
