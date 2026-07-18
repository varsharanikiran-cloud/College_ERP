const Subject = require("../models/Subject");

// Add Subject
exports.addSubject = async (req, res) => {

    try {

        const subject = await Subject.create(req.body);

        res.status(201).json({
            message: "Subject Added Successfully",
            subject
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// Get All Subjects
exports.getAllSubjects = async (req, res) => {

    try {

        const subjects = await Subject.find();

        res.status(200).json(subjects);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
exports.getSubjectByCode = async (req, res) => {

    try {

        const subject = await Subject.findOne({
            subjectCode: req.params.subjectCode
        });

        if (!subject) {
            return res.status(404).json({
                message: "Subject Not Found"
            });
        }

        res.status(200).json(subject);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
exports.updateSubject = async (req, res) => {

    try {

        const subject = await Subject.findOneAndUpdate(
            {
                subjectCode: req.params.subjectCode
            },
            req.body,
            {
                new: true
            }
        );

        if (!subject) {

            return res.status(404).json({
                message: "Subject Not Found"
            });

        }

        res.status(200).json({
            message: "Subject Updated Successfully",
            subject
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
exports.deleteSubject = async (req, res) => {

    try {

        const subject = await Subject.findOneAndDelete({
            subjectCode: req.params.subjectCode
        });

        if (!subject) {

            return res.status(404).json({
                message: "Subject Not Found"
            });

        }

        res.status(200).json({
            message: "Subject Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};