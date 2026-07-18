const Attendance = require("../models/Attendance");

// Mark Attendance
exports.markAttendance = async (req, res) => {

    try {

        const attendance = await Attendance.create(req.body);

        res.status(201).json({
            message: "Attendance Marked Successfully",
            attendance
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// Get Attendance By Student
exports.getAttendanceByStudent = async (req, res) => {

    try {

        const attendance = await Attendance.find({
            studentId: req.params.studentId
        });

        res.status(200).json(attendance);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// Attendance Percentage
exports.getAttendancePercentage = async (req, res) => {

    try {

        const attendance = await Attendance.find({
            studentId: req.params.studentId
        });

        const totalClasses = attendance.length;

        const present = attendance.filter(
            record => record.status === "Present"
        ).length;

        const absent = attendance.filter(
            record => record.status === "Absent"
        ).length;

        const attendancePercentage =
            totalClasses === 0
                ? 0
                : ((present / totalClasses) * 100).toFixed(2);

        res.status(200).json({
            studentId: req.params.studentId,
            totalClasses,
            present,
            absent,
            attendancePercentage
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};