
const express = require("express");

const router = express.Router();

const protect = require("../controllers/authMiddleware");

const {
    createContact,
    getContacts,
    getContactById,
    updateContact,
    deleteContact
} = require("../controllers/contactController");

// All routes below require authentication
router.use(protect);

// CREATE
router.post("/", createContact);

// READ ALL
router.get("/", getContacts);

// READ SINGLE
router.get("/:id", getContactById);

// UPDATE
router.put("/:id", updateContact);

// DELETE
router.delete("/:id", deleteContact);

module.exports = router;
