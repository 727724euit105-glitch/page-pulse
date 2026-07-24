const Audit = require("../models/Audit");

const getHistory = async (req, res) => {
    try {
        const audits = await Audit.find()
            .sort({ createdAt: -1 }) // newest first
            .limit(20); // latest 20 records

        res.json({
            success: true,
            count: audits.length,
            data: audits
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getHistory
};