const fs = require("node:fs")
const path = require("node:path")
const { randomUUID } = require("node:crypto")
const multer = require("multer")

const uploadDirectory = path.resolve(__dirname, "..", "uploads")
fs.mkdirSync(uploadDirectory, { recursive: true })

const photoTypes = new Set(["image/jpeg", "image/png", "image/webp"])
const videoTypes = new Set(["video/mp4", "video/webm"])

const storage = multer.diskStorage({
    destination: (_req, _file, callback) => callback(null, uploadDirectory),
    filename: (_req, file, callback) => {
        const extension = file.mimetype === "image/jpeg"
            ? ".jpg"
            : file.mimetype === "image/png"
                ? ".png"
                : file.mimetype === "image/webp"
                    ? ".webp"
                    : file.mimetype === "video/mp4"
                        ? ".mp4"
                        : ".webm"

        callback(null, `${randomUUID()}${extension}`)
    }
})

const upload = multer({
    storage,
    limits: {
        fileSize: 100 * 1024 * 1024,
        files: 20
    },
    fileFilter: (_req, file, callback) => {
        const allowedTypes = file.fieldname === "photos"
            ? photoTypes
            : file.fieldname === "videos"
                ? videoTypes
                : null

        if (!allowedTypes || !allowedTypes.has(file.mimetype)) {
            return callback(new Error("Unsupported photo or video format"))
        }

        callback(null, true)
    }
})

function uploadCapsuleMedia(req, res, next) {
    upload.fields([
        { name: "photos", maxCount: 12 },
        { name: "videos", maxCount: 8 }
    ])(req, res, (error) => {
        if (error) {
            const message = error.code === "LIMIT_FILE_SIZE"
                ? "Each video must be 100MB or smaller"
                : error.message || "Could not upload the selected media"

            return res.status(400).json({ message })
        }

        next()
    })
}

module.exports = {
    uploadCapsuleMedia,
    uploadDirectory
}
