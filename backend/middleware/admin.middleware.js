const Auth = require("../models/Auth")

async function adminMiddleware(req, res, next) {
    try {
        const user = await Auth.findById(req.user.id).select("role")
        if (!user || user.role !== "admin") {
            return res.status(403).json({ message: "Administrator access required" })
        }

        next()
    } catch (error) {
        console.error("Admin authorization error:", error)
        return res.status(500).json({ message: "Could not verify administrator access" })
    }
}

module.exports = adminMiddleware
