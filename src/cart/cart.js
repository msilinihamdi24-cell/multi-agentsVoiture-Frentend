const KEY = "auto_cart_v1";

export function getCart() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

export function saveCart(items) {
  localStorage.setItem(KEY, JSON.stringify(items));
}

export function addToCart(vehicle) {
  const cart = getCart();
  const exists = cart.find((x) => x._id === vehicle._id);
  if (exists) {
    // on augmente la quantité (si tu veux)
    exists.qty = (exists.qty || 1) + 1;
    saveCart([...cart]);
    return;
  }

  cart.push({
    _id: vehicle._id,
    brand: vehicle.brand,
    model: vehicle.model,
    price: vehicle.price,
    photo: vehicle.photos?.[0] || null,
    qty: 1
  });
  saveCart(cart);
}

export function removeFromCart(id) {
  const cart = getCart().filter((x) => x._id !== id);
  saveCart(cart);
}

export function updateQty(id, qty) {
  const cart = getCart();
  const item = cart.find((x) => x._id === id);
  if (!item) return;
  item.qty = Math.max(1, Number(qty) || 1);
  saveCart([...cart]);
}

export function clearCart() {
  saveCart([]);
}

export function cartTotal() {
  const cart = getCart();
  return cart.reduce((sum, x) => sum + (Number(x.price) || 0) * (x.qty || 1), 0);
}

export function cartCount() {
  const cart = getCart();
  return cart.reduce((sum, x) => sum + (x.qty || 1), 0);
}
