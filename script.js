function getCart() {
  try { return JSON.parse(localStorage.getItem("cart")) || {}; }
  catch (e) { return {}; }
}
function saveCart(c) { localStorage.setItem("cart", JSON.stringify(c)); }
function showMessage(t) {
  const m = document.getElementById("message");
  if (m) m.textContent = t;
}
 
function renderProducts() {
  const box = document.getElementById("product-list");
  if (!box) return;
  PRODUCTS.forEach(p => {
    const d = document.createElement("div");
    d.className = "card";
    d.innerHTML = `<h3>${p.name}</h3><p>Rs. ${p.price} / ${p.unit}</p>
      <input type="number" id="qty-${p.id}" value="1" min="1">
      <button onclick="addToCart('${p.id}')">Add to cart</button>`;
    box.appendChild(d);
  });
}
 
function addToCart(id) {
  const q = document.getElementById("qty-" + id).value;
  if (!isValidQuantity(q)) { showMessage("Enter a whole number of 1 or more."); return; }
  const cart = getCart();
  cart[id] = (cart[id] || 0) + Number(q);
  saveCart(cart);
  showMessage("Added to cart.");
}
 
function clearCart() { localStorage.removeItem("cart"); renderCart(); }
 
function renderCart() {
  const box = document.getElementById("cart-box");
  if (!box) return;
  const cart = getCart();
  const items = PRODUCTS.filter(p => cart[p.id] > 0);
  if (items.length === 0) {
    box.innerHTML = '<p>Your cart is empty</p><a class="btn" href="products.html">Continue shopping</a>';
    return;
  }
  const amounts = items.map(p => calculateAmount(p.price, cart[p.id]));
  const rows = items.map((p, i) =>
    `<tr><td>${p.name}</td><td>Rs. ${p.price}</td><td>${cart[p.id]}</td><td>Rs. ${amounts[i]}</td></tr>`).join("");
  const subtotal = calculateTotal(amounts);
  const discount = calculateDiscount(subtotal);
  const finalPayable = calculateFinalPayable(subtotal);
  box.innerHTML = `<table><tr><th>Product</th><th>Price</th><th>Quantity</th><th>Amount</th></tr>${rows}</table>
    <p>Special offer: 10% off orders of Rs. 500 or more</p>
    <p>Shopping subtotal: Rs. ${subtotal}</p>
    <p>Discount: Rs. ${discount}</p>
    <h3>Final payable: Rs. ${finalPayable}</h3>
    <button onclick="clearCart()">Clear cart</button>`;
}
 
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
renderProducts();
renderCart();