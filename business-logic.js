const PRODUCTS = [
  { id: "apples", name: "Apples", price: 120, unit: "kg" },
  { id: "bananas", name: "Bananas", price: 60, unit: "dozen" },
  { id: "tomatoes", name: "Tomatoes", price: 40, unit: "kg" }
];
 
function isValidQuantity(q) {
  if (q === "" || q === null || q === undefined) return false;
  const n = Number(q);
  return Number.isInteger(n) && n > 0;
}
function calculateAmount(price, qty) { return price * qty; }
function calculateTotal(amounts) { return amounts.reduce((s, a) => s + a, 0); }
 
if (typeof module !== "undefined") {
  module.exports = { PRODUCTS, isValidQuantity, calculateAmount, calculateTotal };
}