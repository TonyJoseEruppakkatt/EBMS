const mongoose = require("mongoose");

const EquipmentSchema = new mongoose.Schema({

    equipmentName: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    serialNumber: {
        type: String,
        required: true,
        unique: true
    },

    availableQuantity: {
        type: Number,
        required: true
    },

    status: {
        type: String,
        enum: ["Available", "Maintenance", "Retired"],
        default: "Available"
    }

});

module.exports = mongoose.model("Equipment", EquipmentSchema);