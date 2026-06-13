const authMiddleware = require("../middleware/authMiddleware");
const express = require("express");


const router = express.Router();

const {

    addEquipment,
    getEquipment,
    getEquipmentById,
    updateEquipment,
    deleteEquipment

} = require("../controllers/equipmentController");


router.post("/", authMiddleware, addEquipment);

router.get("/", authMiddleware, getEquipment);

router.get("/:id", authMiddleware, getEquipmentById);

router.put("/:id", authMiddleware, updateEquipment);

router.delete("/:id", authMiddleware, deleteEquipment);


module.exports = router;