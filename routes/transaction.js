const authMiddleware = require("../middleware/authMiddleware");
const express = require("express");

const router = express.Router();

const {
    borrowEquipment,
    returnEquipment,
    getTransactions
} = require("../controllers/transactionController");

router.post("/borrow", authMiddleware, borrowEquipment);

router.put("/return/:id", authMiddleware, returnEquipment);

router.get("/", authMiddleware, getTransactions);

module.exports = router;