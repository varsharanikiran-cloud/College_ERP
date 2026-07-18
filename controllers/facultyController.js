const Faculty = require("../models/Faculty");

// Add Faculty
exports.addFaculty = async (req,res)=>{

    try{

        const faculty = await Faculty.create(req.body);

        res.status(201).json({
            message:"Faculty Added Successfully",
            faculty
        });

    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};
// Get All Faculty
exports.getAllFaculty = async (req, res) => {

    try {

        const faculty = await Faculty.find();

        res.status(200).json(faculty);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
exports.getFacultyById = async (req, res) => {

    try {

        const faculty = await Faculty.findOne({
            facultyId: req.params.facultyId
        });

        if (!faculty) {
            return res.status(404).json({
                message: "Faculty Not Found"
            });
        }

        res.status(200).json(faculty);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
exports.updateFaculty = async (req, res) => {

    try {

        const faculty = await Faculty.findOneAndUpdate(
            { facultyId: req.params.facultyId },
            req.body,
            { new: true }
        );

        if (!faculty) {

            return res.status(404).json({
                message: "Faculty Not Found"
            });

        }

        res.status(200).json({
            message: "Faculty Updated Successfully",
            faculty
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
exports.deleteFaculty = async (req, res) => {

    try {

        const faculty = await Faculty.findOneAndDelete({
            facultyId: req.params.facultyId
        });

        if (!faculty) {

            return res.status(404).json({
                message: "Faculty Not Found"
            });

        }

        res.status(200).json({
            message: "Faculty Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};