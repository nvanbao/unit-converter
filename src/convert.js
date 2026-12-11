const converters = require("./index");

function convert(name, value) {
  if (typeof value !== "number" || Number.isNaN(value)) {
    throw new TypeError("Value must be a number");
  }
  const fn = converters[name];
  if (typeof fn !== "function") {
    throw new Error(`Unknown conversion: ${name}`);
  }
  return fn(value);
}

function listConversions() {
  return Object.keys(converters);
}

module.exports = { convert, listConversions };
