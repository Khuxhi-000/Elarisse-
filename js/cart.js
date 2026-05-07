
var cart = JSON.parse(localStorage.getItem("elarisse_cart") || "[]");

function saveCart() {
  localStorage.setItem("elarisse_cart", JSON.stringify(cart));
  updateCartUI();
}

function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(i => i.id === productId);
  if (existing) existing.qty++;
  else cart.push({ ...product, qty: 1 });
  saveCart();
  openCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else saveCart();
}

function updateCartUI() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const countEl = document.getElementById("cartCount");
  const totalEl = document.getElementById("cartTotal");
  const itemsEl = document.getElementById("cartItems");
  if (countEl) countEl.textContent = count;
  if (totalEl) totalEl.textContent = total;
  if (itemsEl) {
    if (cart.length === 0) {
      itemsEl.innerHTML = '<p class="cart-empty">Your cart is empty 🛍️</p>';
    } else {
      itemsEl.innerHTML = cart.map(i => `
        <div class="cart-item">
          <img src="${i.image}" alt="${i.name}" />
          <div class="cart-item-info">
            <h4>${i.name}</h4>
            <p>₹${i.price}</p>
            <div class="cart-qty">
              <button onclick="changeQty('${i.id}', -1)">−</button>
              <span>${i.qty}</span>
              <button onclick="changeQty('${i.id}', 1)">+</button>
              <button onclick="removeFromCart('${i.id}')" style="margin-left:auto;color:var(--burgundy)">✕</button>
            </div>
          </div>
        </div>
      `).join("");
    }
  }
}

function openCart() {
  document.getElementById("cartDrawer")?.classList.add("open");
  document.getElementById("cartOverlay")?.classList.add("open");
}
function closeCart() {
  document.getElementById("cartDrawer")?.classList.remove("open");
  document.getElementById("cartOverlay")?.classList.remove("open");
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartUI();
  document.getElementById("cartBtn")?.addEventListener("click", openCart);
  document.getElementById("closeCart")?.addEventListener("click", closeCart);
  document.getElementById("cartOverlay")?.addEventListener("click", closeCart);
});


function goToPayment() {
  if (cart.length === 0) {
    openCart();
    return;
  }
  window.location.href = "payment.html";
}