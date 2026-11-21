const mongoose = require("mongoose")

const feedbackSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Auth",
            required: true,
            index: true
        },
        subject: {
            type: String,
            required: true,
            trim: true,
            minlength: 3,
            maxlength: 120
        },
        message: {
            type: String,
            required: true,
            trim: true,
            minlength: 10,
            maxlength: 5000
        },
        type: {
            type: String,
            enum: ["review", "suggestion", "bug", "other"],
            required: true,
            index: true
        },
        rating: {
            type: Number,
            min: 1,
            max: 5,
            validate: {
                validator: (value) => value == null || Number.isInteger(value),
                message: "Rating must be a whole number from 1 to 5"
            }
        },
        status: {
            type: String,
            enum: ["pending", "under_review", "resolved", "rejected"],
            default: "pending",
            index: true
        },
        adminResponse: {
            type: String,
            default: "",
            maxlength: 3000
        },
        isFeatured: {
            type: Boolean,
            default: false,
            index: true
        },
        attachments: {
            type: [String],
            default: []
        }
    },
    { timestamps: true }
)

feedbackSchema.index({ user: 1, createdAt: -1 })
feedbackSchema.index({ type: 1, status: 1, createdAt: -1 })
feedbackSchema.index({ isFeatured: 1, status: 1, createdAt: -1 })

module.exports = mongoose.model("Feedback", feedbackSchema)
