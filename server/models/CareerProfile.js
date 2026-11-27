
const mongoose = require("mongoose");

const careerProfileSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true
        },

        // Education
        education: {
            type: String,
            default: ""
        },
        fieldOfStudy: {
            type: String,
            default: ""
        },
        institution: {
            type: String,
            default: ""
        },
        graduationYear: {
            type: String,
            default: ""
        },

        // Skills - stored as an array
        skills: {
            type: [String],
            default: []
        },

        // Experience
        experience: {
            type: String,
            default: ""
        },

        // Career preferences
        preferredRole: {
            type: String,
            default: ""
        },
        interests: {
            type: [String],
            default: ""
        },
        preferredLocation: {
            type: String,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "CareerProfile",
    careerProfileSchema
);
