const errorHandler = (err, req, res, next) => {
    res.status(err.status || 500).json({
        success: false,
        requestId: req.requestId,
        error: {
            code: err.code || "INTERNAL_SERVER_ERROR",
            message: err.message || "Internal Server Error"
        }
    });
};

module.exports = errorHandler;