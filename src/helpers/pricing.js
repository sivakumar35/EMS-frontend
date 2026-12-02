export const GST_RATE = 0.18;

export function calculateBillSummary(subtotal) {
  const cleanSubtotal = Number(subtotal) || 0;
  const gst = Number((cleanSubtotal * GST_RATE).toFixed(2));
  const total = Number((cleanSubtotal + gst).toFixed(2));
  return { subtotal: cleanSubtotal, gst, total };
}
