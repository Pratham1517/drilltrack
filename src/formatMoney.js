const INR = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});
export function formatINR(value) {
  const num = Number(value);
  return Number.isFinite(num) ? INR.format(num) : '₹0';
}
