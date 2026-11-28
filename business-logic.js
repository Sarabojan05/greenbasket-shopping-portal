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
 const DISCOUNT_THRESHOLD = 500;
const DISCOUNT_RATE = 0.20;
 
function calculateDiscount(subtotal) {
  return subtotal >= DISCOUNT_THRESHOLD ? subtotal * DISCOUNT_RATE : 0;
}
function calculateFinalPayable(subtotal) {
  return subtotal - calculateDiscount(subtotal);
}

if (typeof module !== "undefined") {
  module.exports = { PRODUCTS, isValidQuantity, calculateAmount, calculateTotal, calculateDiscount, calculateFinalPayable };
}