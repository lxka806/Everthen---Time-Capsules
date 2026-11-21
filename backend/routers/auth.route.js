
const express = require("express")
const router = express.Router()

const {
    register,
    login,
    logout,
    profile
} = require("../controllers/auth.controller")

const authMiddleware = require("../middleware/auth.middleware")

router.post("/register", register)
router.post("/login", login)
router.post("/logout", authMiddleware, logout)
router.get("/profile", authMiddleware, profile)

module.exports = router
