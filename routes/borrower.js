const authMiddleware = require("../middleware/authMiddleware");
const express = require("express");

const router = express.Router();

const {

    addBorrower,
    getBorrowers,
    getBorrowerById,
    updateBorrower,
    deleteBorrower

} = require("../controllers/borrowerController");


router.post("/", authMiddleware, addBorrower);

router.get("/", authMiddleware, getBorrowers);

router.get("/:id", authMiddleware, getBorrowerById);

router.put("/:id", authMiddleware, updateBorrower);

router.delete("/:id", authMiddleware, deleteBorrower);


module.exports = router;