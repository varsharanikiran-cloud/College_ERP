const Student = require("../models/Student");
const Faculty = require("../models/Faculty");
const Subject = require("../models/Subject");
const Attendance = require("../models/Attendance");
const Result = require("../models/Result");
const Fee = require("../models/Fee");
const Timetable = require("../models/Timetable");


// =====================================
// STUDENT DASHBOARD
// =====================================
exports.getStudentDashboard = async (req, res) => {

    try {

        const studentId = req.params.studentId;

        const student = await Student.findOne({
            studentId
        });

        if (!student) {

            return res.status(404).json({
                message: "Student Not Found"
            });

        }

        // Attendance
        const attendanceRecords =
            await Attendance.find({ studentId });

        const totalClasses =
            attendanceRecords.length;

        const presentClasses =
            attendanceRecords.filter(
                record => record.status === "Present"
            ).length;

        const attendancePercentage =
            totalClasses === 0
                ? "0.00"
                : (
                    (presentClasses / totalClasses) * 100
                ).toFixed(2);

        // Results
        const results =
            await Result.find({ studentId });

        let totalPoints = 0;

        results.forEach(result => {

            switch (result.grade) {

                case "A+":
                    totalPoints += 10;
                    break;

                case "A":
                    totalPoints += 9;
                    break;

                case "B":
                    totalPoints += 8;
                    break;

                case "C":
                    totalPoints += 7;
                    break;

                case "D":
                    totalPoints += 6;
                    break;

                default:
                    totalPoints += 0;

            }

        });

        const cgpa =
            results.length === 0
                ? "0.00"
                : (
                    totalPoints / results.length
                ).toFixed(2);

        const backlogs =
            results.filter(
                result => result.grade === "F"
            ).length;

        // Fee
        const fee =
            await Fee.findOne({ studentId });

        const feeStatus =
            fee
                ? fee.status
                : "No Fee Record";

        res.status(200).json({

            student,

            attendancePercentage,

            cgpa,

            backlogs,

            feeStatus

        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// =====================================
// FACULTY DASHBOARD
// =====================================
exports.getFacultyDashboard = async (req, res) => {

    try {

        const facultyId =
            req.params.facultyId;

        const faculty =
            await Faculty.findOne({
                facultyId
            });

        if (!faculty) {

            return res.status(404).json({
                message: "Faculty Not Found"
            });

        }

        const timetable =
            await Timetable.find({
                facultyId
            });

        const subjectsHandled =
            timetable.map(
                item => item.subjectCode
            );

        res.status(200).json({

            faculty,

            totalClassesAssigned:
                timetable.length,

            subjectsHandled

        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// =====================================
// HOD DASHBOARD
// =====================================
exports.getHodDashboard = async (req, res) => {

    try {

        const department =
            req.params.department;

        const students =
            await Student.find({
                department
            });

        const faculty =
            await Faculty.find({
                department
            });

        const subjects =
            await Subject.find({
                department
            });

        res.status(200).json({

            department,

            totalStudents:
                students.length,

            totalFaculty:
                faculty.length,

            totalSubjects:
                subjects.length

        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// =====================================
// PRINCIPAL DASHBOARD
// =====================================
exports.getPrincipalDashboard = async (req, res) => {

    try {

        const totalStudents =
            await Student.countDocuments();

        const totalFaculty =
            await Faculty.countDocuments();

        const totalSubjects =
            await Subject.countDocuments();

        const fees =
            await Fee.find();

        let totalFeesCollected = 0;

        fees.forEach(fee => {

            totalFeesCollected +=
                fee.paidAmount || 0;

        });

        const pendingFees =
            fees.filter(
                fee => fee.status !== "Paid"
            ).length;

        res.status(200).json({

            totalStudents,

            totalFaculty,

            totalSubjects,

            totalFeesCollected,

            pendingFees

        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// =====================================
// MY DASHBOARD
// =====================================
exports.getMyDashboard = async (req, res) => {

    try {

        const { role, studentId, employeeId } = req.user;

        // Student Dashboard
        if (role === "Student") {

            const student = await Student.findOne({ studentId });

            if (!student) {
                return res.status(404).json({
                    message: "Student Not Found"
                });
            }

            return res.status(200).json({
                message: "Student Dashboard",
                student
            });

        }

        // Faculty / Staff Dashboard
        if (role === "Staff") {

            const faculty = await Faculty.findOne({ employeeId });

            if (!faculty) {
                return res.status(404).json({
                    message: "Faculty Not Found"
                });
            }

            return res.status(200).json({
                message: "Staff Dashboard",
                faculty
            });

        }

        // HOD Dashboard
        if (role === "HOD") {

            return res.status(200).json({
                message: "Welcome HOD Dashboard"
            });

        }

        // Principal Dashboard
        if (role === "Principal") {

            return res.status(200).json({
                message: "Welcome Principal Dashboard"
            });

        }

        res.status(403).json({
            message: "Access Denied"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};