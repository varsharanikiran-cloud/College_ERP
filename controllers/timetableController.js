const Timetable = require("../models/Timetable");


// =======================
// Add Timetable
// =======================
exports.addTimetable = async (req, res) => {

    try {

        const timetable = await Timetable.create(req.body);

        res.status(201).json({
            message: "Timetable Added Successfully",
            timetable
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// =======================
// Get Timetable By Semester
// =======================
exports.getTimetableBySemester = async (req, res) => {

    try {

        const timetable = await Timetable.find({
            semester: req.params.semester
        });

        res.status(200).json(timetable);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// =======================
// Get Timetable By Day
// =======================
exports.getTimetableByDay = async (req, res) => {

    try {

        const timetable = await Timetable.find({
            day: req.params.day
        });

        res.status(200).json(timetable);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// =======================
// Update Timetable
// =======================
exports.updateTimetable = async (req, res) => {

    try {

        const timetable = await Timetable.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true
            }
        );

        if (!timetable) {

            return res.status(404).json({
                message: "Timetable Not Found"
            });

        }

        res.status(200).json({
            message: "Timetable Updated Successfully",
            timetable
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// =======================
// Delete Timetable
// =======================
exports.deleteTimetable = async (req, res) => {

    try {

        const timetable = await Timetable.findByIdAndDelete(
            req.params.id
        );

        if (!timetable) {

            return res.status(404).json({
                message: "Timetable Not Found"
            });

        }

        res.status(200).json({
            message: "Timetable Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};