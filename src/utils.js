// Format number in Indian currency format (₹1,23,456.78)
export function formatINR(amount, decimals = 2) {
  if (isNaN(amount) || amount === null || amount === undefined) return '—';
  const num = parseFloat(amount);
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(num);
}

// Format plain number in Indian format
export function formatIndianNumber(num) {
  if (isNaN(num)) return '—';
  return new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num);
}

// Calculate GST
export function calculateGST(amount, gstRate) {
  const base = parseFloat(amount);
  const rate = parseFloat(gstRate);
  if (isNaN(base) || isNaN(rate) || base <= 0 || rate < 0) return null;

  const gstAmount = (base * rate) / 100;
  const totalAmount = base + gstAmount;
  const cgst = gstAmount / 2;
  const sgst = gstAmount / 2;

  return {
    baseAmount: base,
    gstRate: rate,
    gstAmount,
    cgst,
    sgst,
    totalAmount,
  };
}

// Calculate EMI
export function calculateEMI(principal, annualRate, tenureYears) {
  const P = parseFloat(principal);
  const annualR = parseFloat(annualRate);
  const years = parseFloat(tenureYears);

  if (isNaN(P) || isNaN(annualR) || isNaN(years) || P <= 0 || annualR <= 0 || years <= 0) return null;

  const r = annualR / 12 / 100; // Monthly rate
  const n = years * 12;          // Total months

  const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const totalPayment = emi * n;
  const totalInterest = totalPayment - P;

  return {
    principal: P,
    annualRate: annualR,
    tenureYears: years,
    tenureMonths: n,
    monthlyEMI: emi,
    totalInterest,
    totalPayment,
  };
}
