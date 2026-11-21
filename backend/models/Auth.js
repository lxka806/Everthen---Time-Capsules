const mongoose = require("mongoose")
const validator  = require("validator")

const authSchema = new mongoose.Schema(
    {
        fullname: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 200
        },
        
        email: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true,
            validate: [validator.isEmail, "Please provide email with valid form"]
        },

        password: {
            type: String,
            required: true,
            minlength: 8,
            maxlength: 100,
            select: false
        },

        role: {
            type: String,
            enum: ["user", "admin"],
            default: "user"
        }
    },
    {
        timestamps: true
    }
)

module.exports = mongoose.model("Auth", authSchema)