const Borrower = require("../models/Borrower");

// Create Borrower
const addBorrower = async (req, res) => {

    try {

        const borrower = new Borrower(req.body);

        await borrower.save();

        res.status(201).json(borrower);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Get All Borrowers
const getBorrowers = async (req, res) => {

    try {

        const borrowers = await Borrower.find();

        res.json(borrowers);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Get One Borrower
const getBorrowerById = async (req, res) => {

    try {

        const borrower = await Borrower.findById(req.params.id);

        res.json(borrower);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Update Borrower
const updateBorrower = async (req, res) => {

    try {

        const borrower = await Borrower.findByIdAndUpdate(

            req.params.id,
            req.body,
            {
                new: true
            }

        );

        res.json(borrower);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Delete Borrower
const deleteBorrower = async (req, res) => {

    try {

        await Borrower.findByIdAndDelete(req.params.id);

        res.json({
            message: "Borrower Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {

    addBorrower,
    getBorrowers,
    getBorrowerById,
    updateBorrower,
    deleteBorrower

};