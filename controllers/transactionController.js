const Transaction = require("../models/Transaction");
const Equipment = require("../models/Equipment");

const borrowEquipment = async (req, res) => {

    try {

        const {

            borrower,
            equipment,
            quantity,
            borrowDate,
            expectedReturnDate

        } = req.body;

        // Find equipment

        const equipmentItem = await Equipment.findById(equipment);

        if (!equipmentItem) {

            return res.status(404).json({

                message: "Equipment not found"

            });

        }

        // Check quantity

        if (equipmentItem.availableQuantity < quantity) {

            return res.status(400).json({

                message: "Not enough equipment available"

            });

        }

        // Reduce available quantity

        equipmentItem.availableQuantity -= quantity;

        await equipmentItem.save();

        // Create transaction

        const transaction = new Transaction({

            borrower,
            equipment,
            quantity,
            borrowDate,
            expectedReturnDate

        });

        await transaction.save();

        res.status(201).json(transaction);

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};

const returnEquipment = async (req, res) => {

    try {

        const transaction = await Transaction.findById(req.params.id);

        if (!transaction) {

            return res.status(404).json({
                message: "Transaction not found"
            });

        }

        if (transaction.status === "Returned") {

            return res.status(400).json({
                message: "Equipment already returned"
            });

        }

        const equipment = await Equipment.findById(transaction.equipment);

        equipment.availableQuantity += transaction.quantity;

        await equipment.save();

        transaction.status = "Returned";

        transaction.returnDate = new Date();

        await transaction.save();

        res.json({
            message: "Equipment Returned Successfully",
            transaction
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const getTransactions = async (req, res) => {

    try {

        const transactions = await Transaction.find()

            .populate("borrower")

            .populate("equipment");

        res.json(transactions);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {

    borrowEquipment,
    returnEquipment,
    getTransactions

};