const validator = require("validator");

const validateUrl = (url) => {
    if (!url) {
        return {
            valid: false,
            message: "URL is required"
        };
    }

    if (
        !validator.isURL(url, {
            protocols: ["http", "https"],
            require_protocol: true,
        })
    ) {
        return {
            valid: false,
            message: "URL must start with http:// or https://"
        };
    }

    return {
        valid: true
    };
};

module.exports = validateUrl;