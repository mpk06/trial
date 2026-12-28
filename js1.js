/**
 * @template T
 * @typedef {Object} Result
 * @property {boolean} success
 * @property {T|null} data
 * @property {string|null} error
 */

/**
 * @template T
 * @param {T|null} data
 * @param {string|null} error
 * @returns {Result<T>}
 */
function createResult(data, error = null) {
    return {
        success: error === null,
        data: error === null ? data : null,
        error,
    };
}

const successResult = createResult("Data loaded successfully");
const errorResult = createResult(null, "Unable to load data");

console.log("Success:", successResult);
console.log("Error:", errorResult);

if (typeof module !== "undefined") {
    module.exports = { createResult };
}
// Testing my feature-update branch