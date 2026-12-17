const crypto = require("node:crypto");

/** @returns {string} A random 10-digit verification code. */
module.exports = function () {
    return crypto.randomInt(1_000_000_000, 10_000_000_000).toString();
};
