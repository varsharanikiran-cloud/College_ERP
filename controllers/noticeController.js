const Notice = require("../models/Notice");

// Add Notice
exports.addNotice = async (req, res) => {

    try {

        const notice = await Notice.create(req.body);

        res.status(201).json({
            message: "Notice Added Successfully",
            notice
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// Get All Notices
exports.getAllNotices = async (req, res) => {

    try {

        const notices = await Notice.find().sort({ createdAt: -1 });

        res.status(200).json({
            count: notices.length,
            notices
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// Get Notice By ID
exports.getNoticeById = async (req, res) => {

    try {

        const notice = await Notice.findById(req.params.id);

        if (!notice) {

            return res.status(404).json({
                message: "Notice Not Found"
            });

        }

        res.status(200).json(notice);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// Update Notice
exports.updateNotice = async (req, res) => {

    try {

        const notice = await Notice.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!notice) {

            return res.status(404).json({
                message: "Notice Not Found"
            });

        }

        res.status(200).json({
            message: "Notice Updated Successfully",
            notice
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// Delete Notice
exports.deleteNotice = async (req, res) => {

    try {

        const notice = await Notice.findByIdAndDelete(req.params.id);

        if (!notice) {

            return res.status(404).json({
                message: "Notice Not Found"
            });

        }

        res.status(200).json({
            message: "Notice Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};