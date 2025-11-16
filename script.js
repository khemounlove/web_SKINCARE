// Full product data, cart, render, search, theme, slider – same as before
// Add to localStorage cart
window.addToCart = (id) => {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const product = products.find(p => p.id == id);
  const existing = cart.find(i => i.id == id);
  if (existing) existing.qty++; else cart.push({ ...product, qty: 1 });
  localStorage.setItem('cart', JSON.stringify(cart));
  document.getElementById('cartCount').textContent = cart.reduce((s, i) => s + i.qty, 0);
};