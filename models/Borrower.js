const mongoose = require("mongoose");

const BorrowerSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    phoneNumber: {
        type: String,
        required: true
    },

    department: {
        type: String,
        required: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Borrower", BorrowerSchema);