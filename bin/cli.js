#!/usr/bin/env node
const { convert, listConversions } = require("../src/convert");

const [name, raw] = process.argv.slice(2);

if (!name || name === "--list") {
  console.log(listConversions().join("\n"));
  process.exit(0);
}

try {
  console.log(convert(name, Number(raw)));
} catch (err) {
  console.error(err.message);
  process.exit(1);
}
