
const TimeCapsule = require("../models/Messages")
const fs = require("node:fs/promises")
const path = require("node:path")
const { uploadDirectory } = require("../middleware/mediaUpload.middleware")

const MAX_PHOTO_SIZE = 10 * 1024 * 1024

function uploadedFiles(req) {
    return Object.values(req.files || {}).flat()
}

async function removeUploadedFiles(files) {
    await Promise.all(files.map(async (file) => {
        try {
            await fs.unlink(file.path)
        } catch (error) {
            if (error.code !== "ENOENT") {
                console.error("Could not remove rejected capsule media:", error)
            }
        }
    }))
}

function isStoredMediaFilename(filename) {
    return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(jpg|png|webp|mp4|webm)$/i.test(filename)
}

async function removeCapsuleMedia(letter) {
    const filenames = [...new Set([...(letter.photos || []), ...(letter.videos || [])])]
        .filter(isStoredMediaFilename)

    await Promise.all(filenames.map(async (filename) => {
        try {
            await fs.unlink(path.join(uploadDirectory, filename))
        } catch (error) {
            if (error.code !== "ENOENT") throw error
        }
    }))
}

function addMediaReferences(letter) {
    const id = letter._id.toString()
    const addReferences = (kind, filenames) => filenames.map((filename) => (
        /^https?:\/\//i.test(filename)
            ? filename
            : `messages/${id}/media/${kind}/${encodeURIComponent(filename)}`
    ))

    letter.photos = addReferences("photos", letter.photos || [])
    letter.videos = addReferences("videos", letter.videos || [])
    return letter
}

// ADD LETTER
const addLetter = async (req, res) => {
    const files = uploadedFiles(req)

    try {
        const {
            title,
            message,
            openTime,
            photos = [],
            videos = []
        } = req.body || {}

        if (
            typeof title !== "string" ||
            !title.trim() ||
            typeof message !== "string" ||
            !message.trim() ||
            !openTime ||
            !Array.isArray(photos) ||
            !photos.every((photo) => typeof photo === "string") ||
            !Array.isArray(videos) ||
            !videos.every((video) => typeof video === "string")
        ) {
            await removeUploadedFiles(files)
            return res.status(400).json({
                message: "Title, message, and open time are required"
            })
        }

        const startTime = new Date()
        const openingDate = new Date(openTime)

        if (isNaN(openingDate.getTime()) || openingDate <= startTime) {
            await removeUploadedFiles(files)
            return res.status(400).json({
                message: "Open time must be a valid future date"
            })
        }

        const photoFiles = req.files?.photos || []
        if (photoFiles.some((photo) => photo.size > MAX_PHOTO_SIZE)) {
            await removeUploadedFiles(files)
            return res.status(400).json({
                message: "Each photo must be 10MB or smaller"
            })
        }

        const letter = await TimeCapsule.create({
            title: title.trim(),
            message: message.trim(),
            startTime,
            openTime: openingDate,
            photos: [
                ...photos,
                ...photoFiles.map((photo) => photo.filename)
            ],
            videos: [
                ...videos,
                ...(req.files?.videos || []).map((video) => video.filename)
            ],
            owner: req.user.id
        })

        res.status(201).json({
            message: "Letter created successfully",
            letter
        })

    } catch (error) {
        await removeUploadedFiles(files)
        console.error("Error creating capsule:", error)
        res.status(500).json({
            message: "Error creating letter",
            error: error.message
        })
    }
}


// GET ALL LETTERS
const getLetters = async (req, res) => {
    try {
        const letters = await TimeCapsule.find({
            owner: req.user.id
        }).sort({ createdAt: -1 })

        const currentDate = new Date()

        const result = letters.map(letter => {
            const data = addMediaReferences(letter.toObject())

            if (currentDate < letter.openTime) {
                data.message = null
                data.photos = []
                data.videos = []
            }

            return data
        })

        res.status(200).json({
            count: result.length,
            letters: result
        })

    } catch (error) {
        res.status(500).json({
            message: "Error getting letters",
            error: error.message
        })
    }
}


// GET LETTER BY ID
const getLetterById = async (req, res) => {
    try {
        const letter = await TimeCapsule.findOne({
            _id: req.params.id,
            owner: req.user.id
        })

        if (!letter) {
            return res.status(404).json({
                message: "Letter not found"
            })
        }

        if (new Date() < letter.openTime) {
            return res.status(403).json({
                message: "This letter is still locked",
                openTime: letter.openTime
            })
        }

        letter.isOpened = true
        await letter.save()

        res.status(200).json({
            message: "Letter retrieved successfully",
            letter: addMediaReferences(letter.toObject())
        })

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid letter ID"
            })
        }

        res.status(500).json({
            message: "Error getting letter",
            error: error.message
        })
    }
}

// GET CAPSULE MEDIA
const getMedia = async (req, res) => {
    try {
        const { id, kind, filename } = req.params
        if (kind !== "photos" && kind !== "videos") {
            return res.status(404).json({ message: "Media not found" })
        }

        const letter = await TimeCapsule.findOne({
            _id: id,
            owner: req.user.id
        }).select("openTime photos videos")

        if (!letter) {
            return res.status(404).json({ message: "Media not found" })
        }

        if (new Date() < letter.openTime) {
            return res.status(403).json({
                message: "This capsule is still locked",
                openTime: letter.openTime
            })
        }

        if (
            !isStoredMediaFilename(filename) ||
            !letter[kind].includes(filename)
        ) {
            return res.status(404).json({ message: "Media not found" })
        }

        const filePath = path.join(uploadDirectory, filename)
        res.set({
            "Cache-Control": "private, no-store",
            "X-Content-Type-Options": "nosniff"
        })

        return res.sendFile(filePath, (error) => {
            if (error && !res.headersSent) {
                res.status(error.statusCode || 500).json({
                    message: "Could not load capsule media"
                })
            }
        })
    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({ message: "Invalid capsule ID" })
        }

        console.error("Error loading capsule media:", error)
        return res.status(500).json({ message: "Could not load capsule media" })
    }
}


// DELETE LETTER
const deleteLetter = async (req, res) => {
    try {
        const letter = await TimeCapsule.findOneAndDelete({
            _id: req.params.id,
            owner: req.user.id
        })

        if (!letter) {
            return res.status(404).json({
                message: "Letter not found"
            })
        }

        await removeCapsuleMedia(letter)

        res.status(200).json({
            message: "Letter deleted successfully"
        })

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid letter ID"
            })
        }

        res.status(500).json({
            message: "Error deleting letter",
            error: error.message
        })
    }
}


module.exports = {
    addLetter,
    getLetters,
    getLetterById,
    deleteLetter,
    getMedia
}
