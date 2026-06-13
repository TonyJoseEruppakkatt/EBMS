const Equipment = require("../models/Equipment");
const Borrower = require("../models/Borrower");
const Transaction = require("../models/Transaction");

const getDashboardData = async (req, res) => {

    try {

        // Total Equipment Types
        const totalEquipment = await Equipment.countDocuments();

        // Total Borrowers
        const totalBorrowers = await Borrower.countDocuments();

        // Active Borrowings
        const activeBorrowings = await Transaction.countDocuments({

            status: "Borrowed"

        });

        // Returned Items
        const returnedItems = await Transaction.countDocuments({

            status: "Returned"

        });

        // Equipment Currently Available
        const equipmentList = await Equipment.find();

        const equipmentAvailable = equipmentList.reduce(

            (total, item) => total + item.availableQuantity,

            0

        );

        res.json({

            totalEquipment,

            totalBorrowers,

            activeBorrowings,

            returnedItems,

            equipmentAvailable

        });

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};

module.exports = {

    getDashboardData

};