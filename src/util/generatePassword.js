/**
 * Generates a random 16 character password.
 * 
 * @returns {String}
 */

const { randomInt } = require("crypto");

module.exports = function () {
    const CAPSNUM = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890";
    let password = "";

    for (let i = 0; i < 16; i++) {
        password += CAPSNUM[randomInt(CAPSNUM.length)];
    }

    return password;
};
