const express = require("express")
const authMiddleware = require("../middleware/auth.middleware")
const adminMiddleware = require("../middleware/admin.middleware")
const {
    getAdminFeedback,
    getAdminFeedbackStats,
    updateFeedbackStatus,
    respondToFeedback,
    featureFeedback,
    deleteAdminFeedback
} = require("../controllers/feedback.controller")

const router = express.Router()
router.use(authMiddleware, adminMiddleware)

router.get("/stats", getAdminFeedbackStats)
router.get("/", getAdminFeedback)
router.patch("/:id/status", updateFeedbackStatus)
router.patch("/:id/respond", respondToFeedback)
router.patch("/:id/feature", featureFeedback)
router.delete("/:id", deleteAdminFeedback)

module.exports = router
