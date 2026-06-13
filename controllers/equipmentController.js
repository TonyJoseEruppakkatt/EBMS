const Equipment = require("../models/Equipment");

// Add Equipment

const addEquipment = async (req, res) => {

    try {

        const equipment = new Equipment(req.body);

        await equipment.save();

        res.status(201).json(equipment);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// Get All Equipment

const getEquipment = async (req, res) => {

    try {

        const equipment = await Equipment.find();

        res.json(equipment);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// Get One Equipment

const getEquipmentById = async (req, res) => {

    try {

        const equipment = await Equipment.findById(req.params.id);

        res.json(equipment);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// Update Equipment

const updateEquipment = async (req, res) => {

    try {

        const equipment = await Equipment.findByIdAndUpdate(

            req.params.id,

            req.body,

            {
                new: true
            }

        );

        res.json(equipment);

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};


// Delete Equipment

const deleteEquipment = async (req, res) => {

    try {

        await Equipment.findByIdAndDelete(req.params.id);

        res.json({

            message: "Equipment Deleted Successfully"

        });

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};


module.exports = {

    addEquipment,

    getEquipment,

    getEquipmentById,

    updateEquipment,

    deleteEquipment

};