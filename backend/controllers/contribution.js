// controllers/contribution.js
const { Contribution } = require('../models');
const fs = require('fs'); // <-- Import Node.js File System module
const path = require('path');

// uploadProject function (no changes)
exports.uploadProject = async (req, res) => {
    const { projectName, category } = req.body;
    const { file } = req;
    const userId = req.userId;

    if (!file) {
        return res.status(400).json({ message: 'No file uploaded.' });
    }

    try {
        const newContribution = await Contribution.create({
            projectName,
            category,
            fileName: file.filename,
            filePath: file.path,
            UserId: userId
        });
        res.status(201).json(newContribution);
    } catch (error) {
        console.error("Error uploading contribution:", error);
        res.status(500).json({ message: 'Server error during file upload.' });
    }
};

// getMyContributions function (no changes)
exports.getMyContributions = async (req, res) => {
    const userId = req.userId;
    try {
        const contributions = await Contribution.findAll({
            where: { UserId: userId },
            order: [['createdAt', 'DESC']]
        });
        res.status(200).json(contributions);
    } catch (error) {
        console.error("Error fetching contributions:", error);
        res.status(500).json({ message: 'Server error while fetching contributions.' });
    }
};

// --- NEW DELETE FUNCTION ---
exports.deleteContribution = async (req, res) => {
    const { id } = req.params;
    const userId = req.userId;

    try {
        // Find the contribution to ensure it belongs to the logged-in user
        const contribution = await Contribution.findOne({ where: { id, UserId: userId } });

        if (!contribution) {
            return res.status(404).json({ message: "Contribution not found or you don't have permission to delete it." });
        }

        // Delete the physical file from the uploads folder
        fs.unlink(contribution.filePath, (err) => {
            if (err) {
                // Log the error but don't block the process, as the DB record is more important
                console.error("Failed to delete file from disk:", err);
            }
        });

        // Delete the record from the database
        await contribution.destroy();

        res.status(200).json({ message: 'Contribution deleted successfully.' });

    } catch (error) {
        console.error("Error deleting contribution:", error);
        res.status(500).json({ message: 'Server error while deleting contribution.' });
    }
};