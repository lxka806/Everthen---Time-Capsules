const express = require("express")
const dotenv = require("dotenv")
dotenv.config()

if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is required")
}

const mongoose = require("mongoose")
const cookieParser = require("cookie-parser")
const cors = require("cors")

const app = express()

const PORT = Number(process.env.PORT) || 3000
const MONGODB_URL = process.env.MONGODB_URL
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173"

if (!MONGODB_URL) {
    throw new Error("MONGODB_URL is required")
}

const authRoute = require("./routers/auth.route")
const messages = require("./routers/message.route")
const feedback = require("./routers/feedback.route")
const adminFeedback = require("./routers/adminFeedback.route")

app.use(cookieParser())
app.use(express.json())
app.use(cors({
    origin: FRONTEND_URL,
    credentials: true
}))

app.use("/api/auth", authRoute)
app.use("/api/messages", messages)
app.use("/api/feedback", feedback)
app.use("/api/admin/feedback", adminFeedback)

mongoose.connect(MONGODB_URL)
    .then(() => {
        console.log("MONGODB is connected")

        app.listen(PORT, () => {
            console.log("Server is running on port:", PORT)
        })
    })
    .catch((error) => {
        console.error("Could not connect to MongoDB:", error.message)
        process.exitCode = 1
    })