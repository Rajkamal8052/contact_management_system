
const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        firstName: {
            type: String,
            required: [true, "First name is required"],
            trim: true
        },

        lastName: {
            type: String,
            trim: true,
            default: ""
        },

        email: {
            type: String,
            trim: true,
            lowercase: true,
            default: ""
        },

        phone: {
            type: String,
            required: [true, "Phone number is required"],
            trim: true
        },

        company: {
            type: String,
            trim: true,
            default: ""
        },

        jobTitle: {
            type: String,
            trim: true,
            default: ""
        },

        address: {
            type: String,
            trim: true,
            default: ""
        },

        notes: {
            type: String,
            trim: true,
            default: ""
        },

        category: {
            type: String,
            enum: ["Personal", "Work", "Family", "Other"],
            default: "Personal"
        }
    },
    {
        timestamps: true
    }
);

// Index for faster user-specific contact queries
contactSchema.index({ userId: 1, createdAt: -1 });

const Contact = mongoose.model("Contact", contactSchema);

module.exports = Contact;
