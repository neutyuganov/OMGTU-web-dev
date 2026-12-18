export function totals(items) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = subtotal >= 50000 ? Math.round(subtotal * 5) / 100 : 0;
  const total = subtotal - discount;
  const vat = Math.round(total * 100 / 6) / 100;
  return { subtotal, discount, total, vat };
}
