const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const test = require("node:test");

const generatePassword = require("../src/util/generatePassword.js");
const generateCode = require("../src/util/generateCode.js");

test("credentials keep their formats without using Math.random", (t) => {
    t.mock.method(Math, "random", () => assert.fail("Insecure randomness"));
    assert.match(generatePassword(), /^[A-Z0-9]{16}$/);
    assert.match(generateCode(), /^[1-9][0-9]{9}$/);
});

test("passwords sample all 16 positions from the full alphabet", (t) => {
    let draws = 0;
    t.mock.method(crypto, "randomInt", (max) => {
        assert.equal(max, 36);
        return draws++ % 2 === 0 ? 0 : max - 1;
    });
    assert.equal(generatePassword(), "A0".repeat(8));
    assert.equal(draws, 16);
});

test("verification codes include both ends of the ten-digit range", (t) => {
    const randomInt = t.mock.method(crypto, "randomInt", (min) => min);
    assert.equal(generateCode(), "1000000000");
    randomInt.mock.mockImplementation((min, max) => max - 1);
    assert.equal(generateCode(), "9999999999");
});

test("generators never fall back to weak randomness if crypto fails", (t) => {
    t.mock.method(crypto, "randomInt", () => {
        throw new Error("Random source unavailable");
    });
    assert.throws(generatePassword, /Random source unavailable/);
    assert.throws(generateCode, /Random source unavailable/);
});
