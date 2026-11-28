const test = require("node:test");
const assert = require("node:assert/strict");
const { calculateAmount, calculateTotal } = require("../business-logic.js");
 
test("TC-01: price 120 x quantity 2 = 240", () => {
  assert.equal(calculateAmount(120, 2), 240);
});
test("TC-02: cart amounts 240, 60, 120 = 420", () => {
  assert.equal(calculateTotal([240, 60, 120]), 420);
});
test("TC-03: empty cart = 0", () => {
  assert.equal(calculateTotal([]), 0);
});