const express = require("express")
const router = express.Router()
const {
    createFeedback,
    getMyFeedback,
    getFeedbackById,
    updateFeedback,
    deleteFeedback,
} = require("../controllers/feedback.controller")
const protect = require("../middleware/auth.middleware")  // ← your actual middleware path

// EVERY user route needs protect
router.post("/", protect, createFeedback)
router.get("/my", protect, getMyFeedback)    
router.get("/:id", protect, getFeedbackById)
router.put("/:id", protect, updateFeedback)
router.delete("/:id", protect, deleteFeedback)

module.exports = router