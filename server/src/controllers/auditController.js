const validateUrl = require("../utils/validator");
const cache = require("../cache/cache");
const auditWebsite = require("../services/auditService");
const Audit = require("../models/Audit");

const auditController = async (req, res, next) => {
    try {
        const { url } = req.body;

        const validation = validateUrl(url);

        if (!validation.valid) {
            return res.status(400).json({
                success: false,
                requestId: req.requestId,
                error: validation.message
            });
        }

        // Return cached result
        if (cache.has(url)) {
            return res.json({
                success: true,
                requestId: req.requestId,
                cached: true,
                data: cache.get(url)
            });
        }

       // Fetch website
const result = await auditWebsite(url);

// Store in cache
cache.set(url, result);

// Save to MongoDB
const audit = new Audit(result);

await audit.save();

console.log("✅ Audit saved to MongoDB");

// Return response
res.json({
    success: true,
    requestId: req.requestId,
    cached: false,
    data: result
});

    } catch (err) {
        next(err);
    }
};

module.exports = auditController;