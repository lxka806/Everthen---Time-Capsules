const mongoose = require("mongoose")

const timeSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        message: {
            type: String,
            required: true
        },
        startTime: {
            type: Date,
            required: true
        },
        openTime: {
            type: Date,
            required: true
        },
        isOpened: {
            type: Boolean,
            default: false
        },
        photos: [{
            type: String
        }],
        videos: [{
            type: String
        }],
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Auth",
            required: true
        }
    },
    {
        timestamps: true
    }
)

module.exports = mongoose.model("TimeCapsule", timeSchema)