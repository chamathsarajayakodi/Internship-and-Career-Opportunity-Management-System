
const db = require("../config/db");
const bcrypt = require("bcrypt");

const registerUser = async (req, res) => {
    try {
        const { full_name, email, password } = req.body;

        // Validate required fields
        if (!full_name || !email || !password) {
            return res.status(400).json({
                message: "Full name, email and password are required."
            });
        }

        // Check email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                message: "Please enter a valid email address."
            });
        }

        // Check password length
        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must contain at least 8 characters."
            });
        }

        // Check whether email already exists
        const [existingUsers] = await db.query(
            "SELECT user_id FROM users WHERE email = ?",
            [email.trim().toLowerCase()]
        );

        if (existingUsers.length > 0) {
            return res.status(409).json({
                message: "Email is already registered."
            });
        }

        // Hash the password
        const passwordHash = await bcrypt.hash(password, 10);

        // Start database transaction
        const connection = await db.getConnection();

        try {
            await connection.beginTransaction();

            const [userResult] = await connection.query(
                `INSERT INTO users (full_name, email, password_hash, role)
                 VALUES (?, ?, ?, ?)`,
                [
                    full_name.trim(),
                    email.trim().toLowerCase(),
                    passwordHash,
                    "student"
                ]
            );

            const userId = userResult.insertId;

            await connection.query(
                "INSERT INTO student_profiles (user_id) VALUES (?)",
                [userId]
            );

            await connection.commit();

            return res.status(201).json({
                message: "Student registered successfully.",
                user: {
                    user_id: userId,
                    full_name: full_name.trim(),
                    email: email.trim().toLowerCase(),
                    role: "student"
                }
            });

        } catch (error) {
            await connection.rollback();
            throw error;
        } finally {
            connection.release();
        }

    } catch (error) {
        console.error("Registration error:", error);

        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "Email is already registered."
            });
        }

        return res.status(500).json({
            message: "Registration failed. Please try again."
        });
    }
};

module.exports = { registerUser };
