import express from "express";
import { sql } from "../config/db.js";
import { createNewTransaction, deleteTransaction, getTransactionsByUserId, getTransactionSummaryByUserId } from "../controllers/transactions.controller.js";

const router = express.Router();

//Create a new transaction
router.post("/", createNewTransaction);

//GET Transactions for a user
router.get("/:userId", getTransactionsByUserId);

//Delete a transaction
router.delete("/:id", deleteTransaction);

//Get transaction summary for a user
router.get("/summary/:userId", getTransactionSummaryByUserId);

export default router;