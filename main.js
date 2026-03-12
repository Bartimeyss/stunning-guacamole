#!/usr/bin/env node

const input = process.argv[2];

if (input === undefined) {
  console.error("Usage: node main.js <temperature_celsius>");
  process.exit(1);
}

const celsius = Number.parseFloat(input);

if (!Number.isFinite(celsius)) {
  console.error("Temperature must be a number (Celsius).");
  process.exit(1);
}

const fahrenheit = (celsius * 9) / 5 + 32;
console.log(fahrenheit);
