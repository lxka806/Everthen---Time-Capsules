const mongoose = require("mongoose")
const Feedback = require("../models/Feedback")

const ALLOWED_STATUSES = ["pending", "under_review", "resolved", "rejected"]

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function isValidObjectId(id) {
    return mongoose.Types.ObjectId.isValid(id)
}

function badRequest(res, message) {
    return res.status(400).json({ success: false, message })
}

function notFound(res, message = "Feedback not found") {
    return res.status(404).json({ success: false, message })
}

function forbidden(res, message) {
    return res.status(403).json({ success: false, message })
}

function serverError(res, error) {
    return res.status(500).json({ success: false, message: error.message })
}

/* ------------------------------------------------------------------ */
/* USER ROUTES                                                         */
/* ------------------------------------------------------------------ */

// CREATE FEEDBACK
const createFeedback = async (req, res) => {
    try {
        const { subject, message, type, rating, attachments } = req.body

        if (!subject || !message || !type) {
            return badRequest(res, "Subject, message and type are required")
        }

        const feedback = await Feedback.create({
            user: req.user.id,
            subject,
            message,
            type,
            rating,
            attachments,
        })

        return res.status(201).json({
            success: true,
            message: "Feedback submitted successfully",
            feedback,
        })
    } catch (error) {
        return serverError(res, error)
    }
}

// GET LOGGED-IN USER FEEDBACK
const getMyFeedback = async (req, res) => {
    try {
        const feedback = await Feedback.find({ user: req.user.id }).sort({
            createdAt: -1,
        })

        return res.status(200).json({
            success: true,
            count: feedback.length,
            feedback,
        })
    } catch (error) {
        return serverError(res, error)
    }
}

// GET SINGLE FEEDBACK
const getFeedbackById = async (req, res) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            return badRequest(res, "Invalid feedback ID")
        }

        const feedback = await Feedback.findById(req.params.id)

        if (!feedback) return notFound(res)

        const isOwner = feedback.user.toString() === req.user.id.toString()
        const isAdmin = req.user?.role === "admin"

        if (!isOwner && !isAdmin) return forbidden(res, "You are not authorized to view this feedback")

        return res.status(200).json({ success: true, feedback })
    } catch (error) {
        return serverError(res, error)
    }
}

// UPDATE OWN FEEDBACK
const updateFeedback = async (req, res) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            return badRequest(res, "Invalid feedback ID")
        }

        const { subject, message, type, rating } = req.body

        const feedback = await Feedback.findById(req.params.id)
        if (!feedback) return notFound(res)

        if (feedback.user.toString() !== req.user.id.toString()) {
            return forbidden(res, "You can only update your own feedback")
        }

        if (feedback.status !== "pending") {
            return badRequest(
                res,
                "You can only update pending feedback"
            )
        }

        if (subject !== undefined) feedback.subject = subject
        if (message !== undefined) feedback.message = message
        if (type !== undefined) feedback.type = type
        if (rating !== undefined) feedback.rating = rating

        await feedback.save()

        return res.status(200).json({
            success: true,
            message: "Feedback updated successfully",
            feedback,
        })
    } catch (error) {
        return serverError(res, error)
    }
}

// DELETE OWN FEEDBACK
const deleteFeedback = async (req, res) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            return badRequest(res, "Invalid feedback ID")
        }

        const feedback = await Feedback.findById(req.params.id)
        if (!feedback) return notFound(res)

        if (feedback.user.toString() !== req.user.id.toString()) {
            return forbidden(res, "You can only delete your own feedback")
        }

        if (feedback.status !== "pending") {
            return badRequest(
                res,
                "You cannot delete feedback that is being reviewed or completed"
            )
        }

        await Feedback.findByIdAndDelete(req.params.id)

        return res.status(200).json({
            success: true,
            message: "Feedback deleted successfully",
        })
    } catch (error) {
        return serverError(res, error)
    }
}

/* ------------------------------------------------------------------ */
/* ADMIN ROUTES                                                        */
/* ------------------------------------------------------------------ */

// ADMIN: GET ALL FEEDBACK (paginated, filterable)
const getAdminFeedback = async (req, res) => {
    try {
        const { type, status, search, page = 1, limit = 10 } = req.query

        const filter = {}
        if (type) filter.type = type
        if (status) filter.status = status

        if (search) {
            filter.$or = [
                { subject: { $regex: search, $options: "i" } },
                { message: { $regex: search, $options: "i" } },
            ]
        }

        const pageNumber = Math.max(1, Number(page) || 1)
        const limitNumber = Math.min(100, Math.max(1, Number(limit) || 10))

        const [feedback, total] = await Promise.all([
            Feedback.find(filter)
                .populate("user", "username email")
                .sort({ createdAt: -1 })
                .skip((pageNumber - 1) * limitNumber)
                .limit(limitNumber),
            Feedback.countDocuments(filter),
        ])

        return res.status(200).json({
            success: true,
            total,
            page: pageNumber,
            pages: Math.ceil(total / limitNumber),
            feedback,
        })
    } catch (error) {
        return serverError(res, error)
    }
}

// ADMIN: FEEDBACK STATISTICS
const getAdminFeedbackStats = async (req, res) => {
    try {
        const [total, pending, underReview, resolved, rejected, byType] =
            await Promise.all([
                Feedback.countDocuments(),
                Feedback.countDocuments({ status: "pending" }),
                Feedback.countDocuments({ status: "under_review" }),
                Feedback.countDocuments({ status: "resolved" }),
                Feedback.countDocuments({ status: "rejected" }),
                Feedback.aggregate([
                    { $group: { _id: "$type", count: { $sum: 1 } } },
                ]),
            ])

        return res.status(200).json({
            success: true,
            stats: { total, pending, underReview, resolved, rejected, byType },
        })
    } catch (error) {
        return serverError(res, error)
    }
}

// ADMIN: UPDATE STATUS (+ optional adminResponse in same call)
const updateFeedbackStatus = async (req, res) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            return badRequest(res, "Invalid feedback ID")
        }

        const { status, adminResponse } = req.body

        if (status !== undefined && !ALLOWED_STATUSES.includes(status)) {
            return badRequest(res, "Invalid feedback status")
        }

        const feedback = await Feedback.findById(req.params.id)
        if (!feedback) return notFound(res)

        if (status !== undefined) feedback.status = status
        if (adminResponse !== undefined) feedback.adminResponse = adminResponse

        await feedback.save()

        return res.status(200).json({
            success: true,
            message: "Feedback updated successfully",
            feedback,
        })
    } catch (error) {
        return serverError(res, error)
    }
}

// ADMIN: RESPOND TO FEEDBACK
const respondToFeedback = async (req, res) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            return badRequest(res, "Invalid feedback ID")
        }

        const { adminResponse } = req.body

        if (!adminResponse || !adminResponse.trim()) {
            return badRequest(res, "Admin response is required")
        }

        const feedback = await Feedback.findByIdAndUpdate(
            req.params.id,
            { adminResponse: adminResponse.trim() },
            { new: true, runValidators: true }
        )

        if (!feedback) return notFound(res)

        return res.status(200).json({
            success: true,
            message: "Response submitted successfully",
            feedback,
        })
    } catch (error) {
        return serverError(res, error)
    }
}

// ADMIN: FEATURE / UNFEATURE
const featureFeedback = async (req, res) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            return badRequest(res, "Invalid feedback ID")
        }

        const feedback = await Feedback.findById(req.params.id)
        if (!feedback) return notFound(res)

        feedback.isFeatured = !feedback.isFeatured
        await feedback.save()

        return res.status(200).json({
            success: true,
            message: feedback.isFeatured
                ? "Feedback featured successfully"
                : "Feedback unfeatured successfully",
            feedback,
        })
    } catch (error) {
        return serverError(res, error)
    }
}

// ADMIN: DELETE FEEDBACK
const deleteAdminFeedback = async (req, res) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            return badRequest(res, "Invalid feedback ID")
        }

        const feedback = await Feedback.findByIdAndDelete(req.params.id)
        if (!feedback) return notFound(res)

        return res.status(200).json({
            success: true,
            message: "Feedback deleted successfully",
        })
    } catch (error) {
        return serverError(res, error)
    }
}

module.exports = {
    // User
    createFeedback,
    getMyFeedback,
    getFeedbackById,
    updateFeedback,
    deleteFeedback,

    // Admin
    getAdminFeedback,
    getAdminFeedbackStats,
    updateFeedbackStatus,
    respondToFeedback,
    featureFeedback,
    deleteAdminFeedback,
}