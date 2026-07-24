const axios = require("axios");
const cheerio = require("cheerio");

const auditWebsite = async (url) => {
    try {
        const start = Date.now();

        const response = await axios.get(url, {
            timeout: Number(process.env.REQUEST_TIMEOUT) || 15000,

            headers: {
                "User-Agent":
                    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36 PagePulse/1.0",
                "Accept":
                    "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
                "Accept-Language": "en-US,en;q=0.9",
            },

            maxRedirects: 5,
        });

       const end = Date.now();

const $ = cheerio.load(response.data);

// Extract page title
const pageTitle = $("title").text().trim();

const title =
    !pageTitle ||
    pageTitle.toLowerCase() === "loading..."
        ? "Dynamic title (JavaScript rendered)"
        : pageTitle;

return {
    url,
    status: response.status,
    responseTime: end - start,
    https: url.startsWith("https"),
    title,
    server: response.headers.server || "Unknown",
    contentType: response.headers["content-type"] || "Unknown",
    checkedAt: new Date().toISOString()
};

    } catch (error) {

        // Log actual error to terminal
        console.error("========== PAGE PULSE ERROR ==========");
        console.error("Code:", error.code);
        console.error("Message:", error.message);

        if (error.response) {
            console.error("HTTP Status:", error.response.status);
        }

        console.error("======================================");

        // Request Timeout
        if (error.code === "ECONNABORTED") {
            const err = new Error(
                "The target website did not respond within the timeout period."
            );
            err.status = 408;
            err.code = "REQUEST_TIMEOUT";
            throw err;
        }

        // HTTP Errors (403,404,500...)
        if (error.response) {

            const status = error.response.status;

            let message = `Target website returned HTTP ${status}.`;

            switch (status) {

                case 400:
                    message = "The target website rejected the request (HTTP 400).";
                    break;

                case 401:
                    message = "Authentication is required to access the target website (HTTP 401).";
                    break;

                case 403:
                    message = "The target website denied access (HTTP 403). This website may be protected against automated requests.";
                    break;

                case 404:
                    message = "The requested page was not found (HTTP 404).";
                    break;

                case 429:
                    message = "The target website is rate limiting requests (HTTP 429).";
                    break;

                default:
                    if (status >= 500) {
                        message = "The target website is currently experiencing server errors.";
                    }
            }

            const err = new Error(message);
            err.status = status;
            err.code = "HTTP_ERROR";
            throw err;
        }

        // DNS Lookup Failure
        if (error.code === "ENOTFOUND") {
            const err = new Error(
                "Website domain could not be found."
            );
            err.status = 404;
            err.code = "DNS_ERROR";
            throw err;
        }

        // SSL Certificate Error
        if (error.code === "DEPTH_ZERO_SELF_SIGNED_CERT") {
            const err = new Error(
                "The target website has an invalid SSL certificate."
            );
            err.status = 495;
            err.code = "SSL_ERROR";
            throw err;
        }

        // Connection Reset
        if (error.code === "ECONNRESET") {
            const err = new Error(
                "Connection was reset by the target website."
            );
            err.status = 502;
            err.code = "CONNECTION_RESET";
            throw err;
        }

        // Network Unreachable
        if (error.code === "ECONNREFUSED") {
            const err = new Error(
                "The target website refused the connection."
            );
            err.status = 502;
            err.code = "CONNECTION_REFUSED";
            throw err;
        }

        // Generic Error
        const err = new Error(
            error.message || "Failed to fetch the target website."
        );

        err.status = 502;
        err.code = error.code || "FETCH_FAILED";

        throw err;
    }
};

module.exports = auditWebsite;