
const db = require("../config/db");

// 1. Register Student
exports.createStudent = async (req, res) => {
    try {
        const { name, email, phone, course } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                success: false,
                message: "Name and email are required"
            });
        }

        const sql = `
            INSERT INTO students (name, email, phone, course)
            VALUES (?, ?, ?, ?)
        `;

        const [result] = await db.query(sql, [
            name.trim(),
            email.trim(),
            phone || null,
            course || null
        ]);

        res.status(201).json({
            success: true,
            message: "Student registered successfully",
            studentId: result.insertId
        });

    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                success: false,
                message: "Email already exists"
            });
        }

        res.status(500).json({
            success: false,
            message: "Failed to register student"
        });
    }
};


// 2. Get All Students
exports.getAllStudents = async (req, res) => {
    try {
        const [students] = await db.query(
            "SELECT * FROM students ORDER BY id DESC"
        );

        res.status(200).json({
            success: true,
            count: students.length,
            data: students
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve students"
        });
    }
};


// 3. Get Student By ID
exports.getStudentById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid student ID"
            });
        }

        const [students] = await db.query(
            "SELECT * FROM students WHERE id = ?",
            [id]
        );

        if (students.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            data: students[0]
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve student"
        });
    }
};


// 4. Update Student
exports.updateStudent = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, phone, course } = req.body;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid student ID"
            });
        }

        if (!name || !email) {
            return res.status(400).json({
                success: false,
                message: "Name and email are required"
            });
        }

        const sql = `
            UPDATE students
            SET name = ?, email = ?, phone = ?, course = ?
            WHERE id = ?
        `;

        const [result] = await db.query(sql, [
            name.trim(),
            email.trim(),
            phone || null,
            course || null,
            id
        ]);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Student updated successfully"
        });

    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                success: false,
                message: "Email already exists"
            });
        }

        res.status(500).json({
            success: false,
            message: "Failed to update student"
        });
    }
};


// 5. Delete Student
exports.deleteStudent = async (req, res) => {
    try {
        const { id } = req.params;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid student ID"
            });
        }

        const [result] = await db.query(
            "DELETE FROM students WHERE id = ?",
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Student deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete student"
        });
    }
};
