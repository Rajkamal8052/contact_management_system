
const Contact = require("../models/Contact");
const mongoose = require("mongoose");

// CREATE CONTACT
exports.createContact = async (req, res) => {
    try {
        const {
            firstName,
            lastName,
            email,
            phone,
            company,
            jobTitle,
            address,
            notes,
            category
        } = req.body;

        // Validate required fields
        if (!firstName || !phone) {
            return res.status(400).json({
                success: false,
                message: "First name and phone are required"
            });
        }

        // Create contact
        const contact = await Contact.create({
            userId: req.user.id,
            firstName,
            lastName,
            email,
            phone,
            company,
            jobTitle,
            address,
            notes,
            category
        });

        res.status(201).json({
            success: true,
            message: "Contact created successfully",
            contact
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// GET ALL CONTACTS
exports.getContacts = async (req, res) => {
    try {
        const contacts = await Contact.find({
            userId: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            total: contacts.length,
            contacts
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



// GET SINGLE CONTACT
exports.getContactById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid contact ID"
            });
        }

        const contact = await Contact.findOne({
            _id: id,
            userId: req.user.id
        });

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: "Contact not found"
            });
        }

        res.status(200).json({
            success: true,
            contact
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



// UPDATE CONTACT
exports.updateContact = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid contact ID"
            });
        }

        const allowedFields = [
            "firstName",
            "lastName",
            "email",
            "phone",
            "company",
            "jobTitle",
            "address",
            "notes",
            "category"
        ];

        const updates = {};

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        });

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid fields provided for update"
            });
        }

        const contact = await Contact.findOneAndUpdate(
            {
                _id: id,
                userId: req.user.id
            },
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: "Contact not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Contact updated successfully",
            contact
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



// DELETE CONTACT
exports.deleteContact = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid contact ID"
            });
        }

        const contact = await Contact.findOneAndDelete({
            _id: id,
            userId: req.user.id
        });

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: "Contact not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Contact deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
