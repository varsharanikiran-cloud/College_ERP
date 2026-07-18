const Student = require("../models/Student");

// Add Student
exports.addStudent = async (req, res) => {

    try {

        const student = await Student.create(req.body);

        res.status(201).json({
            message: "Student Added Successfully",
            student
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
exports.getAllStudents = async (req, res) => {
    try {

        const students = await Student.find();

        res.status(200).json(students);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

exports.getStudentById = async (req, res) => {

    try {

        console.log("PARAMS:", req.params);
        console.log("STUDENT ID:", req.params.studentId);

        const student = await Student.findOne({
            studentId: req.params.studentId
        });

        console.log("FOUND STUDENT:", student);

        if (!student) {

            return res.status(404).json({
                message: "Student Not Found"
            });

        }

        res.status(200).json(student);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};
// Update Student
exports.updateStudent = async (req, res) => {

    try {

        const student = await Student.findOneAndUpdate(
            { studentId: req.params.studentId },
            req.body,
            { new: true }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student Not Found"
            });
        }

        res.status(200).json({
            message: "Student Updated Successfully",
            student
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
exports.deleteStudent = async (req, res) => {

    try {

        const student = await Student.findOneAndDelete({
            studentId: req.params.studentId
        });

        if (!student) {

            return res.status(404).json({
                message: "Student Not Found"
            });

        }

        res.status(200).json({
            message: "Student Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// Calculate CGPA
exports.calculateCGPA = async (req, res) => {

    try {

        const results = await Result.find({
            studentId: req.params.studentId
        });

        if (results.length === 0) {

            return res.status(404).json({
                message: "No Results Found"
            });

        }

        let totalGradePoints = 0;

        results.forEach(result => {

            switch(result.grade){

                case "A+":
                    totalGradePoints += 10;
                    break;

                case "A":
                    totalGradePoints += 9;
                    break;

                case "B":
                    totalGradePoints += 8;
                    break;

                case "C":
                    totalGradePoints += 7;
                    break;

                case "D":
                    totalGradePoints += 6;
                    break;

                default:
                    totalGradePoints += 0;
            }

        });

        const cgpa =
            (totalGradePoints / results.length)
            .toFixed(2);

        res.status(200).json({
            studentId: req.params.studentId,
            totalSubjects: results.length,
            cgpa
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};