const Result = require("../models/Result");

// Add Result
exports.addResult = async (req, res) => {

    try {

        const {
            studentId,
            subjectCode,
            semester,
            internalMarks,
            externalMarks
        } = req.body;

        const totalMarks =
            Number(internalMarks) +
            Number(externalMarks);

        let grade = "F";

        if(totalMarks >= 90) grade = "A+";
        else if(totalMarks >= 80) grade = "A";
        else if(totalMarks >= 70) grade = "B";
        else if(totalMarks >= 60) grade = "C";
        else if(totalMarks >= 50) grade = "D";

        const result = await Result.create({
            studentId,
            subjectCode,
            semester,
            internalMarks,
            externalMarks,
            totalMarks,
            grade
        });

        res.status(201).json({
            message:"Result Added Successfully",
            result
        });

    } catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};
// Get Results By Student
exports.getResultsByStudent = async (req, res) => {

    try {

        const results = await Result.find({
            studentId: req.params.studentId
        });

        res.status(200).json(results);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// Semester Wise Result
exports.getSemesterResult = async (req, res) => {

    try {

        const results = await Result.find({
            studentId: req.params.studentId,
            semester: req.params.semester
        });

        if (results.length === 0) {

            return res.status(404).json({
                message: "No Results Found"
            });

        }

        const totalMarks = results.reduce(
            (sum, result) => sum + result.totalMarks,
            0
        );

        const semesterPercentage =
            (totalMarks / results.length).toFixed(2);

        res.status(200).json({
            studentId: req.params.studentId,
            semester: req.params.semester,
            subjects: results,
            semesterPercentage
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// Backlog Detection
exports.getBacklogs = async (req, res) => {

    try {

        const results = await Result.find({
            studentId: req.params.studentId
        });

        const failedSubjects = results.filter(
            result => result.grade === "F"
        );

        res.status(200).json({
            studentId: req.params.studentId,
            backlogs: failedSubjects.length,
            failedSubjects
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
            (totalPoints / results.length).toFixed(2);

        res.status(200).json({
            studentId: req.params.studentId,
            cgpa
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};