export function formatCurrency(amount, decimals = 0) {
  return `₹${Number(amount || 0).toFixed(decimals)}`;
}

export function formatDuration(mins) {
  if (!mins) return '60 MINS';
  if (mins < 60) return `${mins} MINS`;
  const hrs = Math.floor(mins / 60);
  const rem = mins % 60;
  return rem ? `${hrs} HRS ${rem} MINS` : `${hrs} ${hrs === 1 ? 'HR' : 'HRS'}`;
}
