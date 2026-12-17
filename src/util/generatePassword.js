const crypto = require("node:crypto");
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890";

/** @returns {string} A random 16-character password or redeem code. */
module.exports = function () {
    let password = "";

    for (let i = 0; i < 16; i++) {
        password += alphabet[crypto.randomInt(alphabet.length)];
    }

    return password;
};
