const express = require("express")
const router = express.Router()

const {
    addLetter,
    getLetters,
    getLetterById,
    deleteLetter,
    getMedia
} = require("../controllers/message.controller")

const authMiddleware = require("../middleware/auth.middleware")
const { uploadCapsuleMedia } = require("../middleware/mediaUpload.middleware")

router.post("/", authMiddleware, uploadCapsuleMedia, addLetter)
router.get("/", authMiddleware, getLetters)
router.get("/:id/media/:kind/:filename", authMiddleware, getMedia)
router.get("/:id", authMiddleware, getLetterById)
router.delete("/:id", authMiddleware, deleteLetter)

module.exports = router
