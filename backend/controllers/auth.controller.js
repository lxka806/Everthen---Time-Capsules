
const Auth = require("../models/Auth")
const validator = require("validator")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const isProduction = process.env.NODE_ENV === "production"

const cookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: "/"
}

// REGISTER
const register = async (req, res) => {
    try {
        const { fullname, email, password } = req.body || {}

        const normalizedfullname = typeof fullname === "string" ? fullname.trim() : ""
        const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : ""

        if (!normalizedfullname || !normalizedEmail || typeof password !== "string" || !password) {
            return res.status(400).json({
                message: "All fields are required"
            })
        }

        if (
            normalizedfullname.length < 2 ||
            normalizedfullname.length > 50 ||
            password.length < 8 ||
            password.length > 100
        ) {
            return res.status(400).json({
                message: "Invalid field lengths"
            })
        }

        if (!validator.isEmail(normalizedEmail)) {
            return res.status(400).json({
                message: "Invalid email"
            })
        }

        const existingUser = await Auth.findOne({
            email: normalizedEmail
        })

        if (existingUser) {
            return res.status(409).json({
                message: "Email already exists"
            })
        }

        const hashpassword = await bcrypt.hash(password, 12)

        const newUser = await Auth.create({
            fullname: normalizedfullname,
            email: normalizedEmail,
            password: hashpassword
        })

        const token = jwt.sign(
            { id: newUser._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        )

        res.cookie("token", token, cookieOptions)

        return res.status(201).json({
            message: "Account created successfully",
            user: {
                id: newUser._id,
                fullname: newUser.fullname,
                email: newUser.email,
                role: newUser.role
            }
        })

    } catch (e) {
        console.log("REGISTER ERROR:", e)

        if (e.code === 11000) {
            return res.status(409).json({
                message: "Email already exists"
            })
        }

        return res.status(500).json({
            message: "Server Error"
        })
    }
}


// LOGIN
const login = async (req, res) => {
    try {
        const { email, password } = req.body || {}

        const normalizedEmail = typeof email === "string"
            ? email.trim().toLowerCase()
            : ""

        if (!normalizedEmail || typeof password !== "string" || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            })
        }

        const user = await Auth.findOne({
            email: normalizedEmail
        }).select("+password")

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            })
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        )

        res.cookie("token", token, cookieOptions)

        return res.status(200).json({
            message: "Login successful",
            user: {
                id: user._id,
                fullname: user.fullname,
                email: user.email,
                role: user.role
            }
        })

    } catch (e) {
        console.log("LOGIN ERROR:", e)

        return res.status(500).json({
            message: "Server Error"
        })
    }
}


// LOGOUT
const logout = async (req, res) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: isProduction,
            sameSite: isProduction ? "none" : "lax",
            path: "/"
        })

        return res.status(200).json({
            message: "Logout successful"
        })

    } catch (e) {
        console.log("LOGOUT ERROR:", e)

        return res.status(500).json({
            message: "Server Error"
        })
    }
}


// PROFILE
const profile = async (req, res) => {
    try {
        const user = await Auth.findById(req.user.id).select("-password")

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        return res.status(200).json({
            user
        })

    } catch (e) {
        console.log("PROFILE ERROR:", e)

        return res.status(500).json({
            message: "Server Error"
        })
    }
}


module.exports = {
    register,
    login,
    logout,
    profile
}
