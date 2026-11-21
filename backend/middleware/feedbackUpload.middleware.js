const fs = require("node:fs")
const path = require("node:path")
const { randomUUID } = require("node:crypto")
const multer = require("multer")
const { uploadDirectory } = require("./mediaUpload.middleware")

const feedbackUploadDirectory = path.join(uploadDirectory, "feedback")
fs.mkdirSync(feedbackUploadDirectory, { recursive: true })

const extensions = new Map([
    ["image/jpeg", ".jpg"],
    ["image/png", ".png"],
    ["image/webp", ".webp"]
])

const upload = multer({
    storage: multer.diskStorage({
        destination: (_req, _file, callback) => callback(null, feedbackUploadDirectory),
        filename: (_req, file, callback) => {
            callback(null, `${randomUUID()}${extensions.get(file.mimetype)}`)
        }
    }),
    limits: { fileSize: 5 * 1024 * 1024, files: 1 },
    fileFilter: (_req, file, callback) => {
        if (!extensions.has(file.mimetype)) {
            return callback(new Error("Screenshot must be a PNG, JPEG, or WEBP image"))
        }
        callback(null, true)
    }
})

function uploadFeedbackScreenshot(req, res, next) {
    upload.single("screenshot")(req, res, (error) => {
        if (error) {
            const message = error.code === "LIMIT_FILE_SIZE"
                ? "Screenshot must be 5MB or smaller"
                : error.message || "Could not upload the screenshot"
            return res.status(400).json({ message })
        }
        next()
    })
}

module.exports = { feedbackUploadDirectory, uploadFeedbackScreenshot }
