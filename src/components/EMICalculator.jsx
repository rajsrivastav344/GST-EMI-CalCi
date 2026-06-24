import { useState, useMemo } from 'react';
import { calculateEMI, formatINR } from '../utils';
import CopyButton from './CopyButton';
import { AlertCircle } from 'lucide-react';

export default function EMICalculator() {
  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState('');
  const [tenure, setTenure] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    const p = parseFloat(principal);
    const r = parseFloat(rate);
    const t = parseFloat(tenure);
    if (!principal) errs.principal = 'Loan amount is required';
    else if (isNaN(p) || p <= 0) errs.principal = 'Enter a valid loan amount';
    if (!rate) errs.rate = 'Interest rate is required';
    else if (isNaN(r) || r <= 0 || r > 100) errs.rate = 'Rate must be between 0.1% and 100%';
    if (!tenure) errs.tenure = 'Tenure is required';
    else if (isNaN(t) || t <= 0 || t > 30) errs.tenure = 'Tenure must be between 1 and 30 years';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const result = useMemo(() => {
    const p = parseFloat(principal);
    const r = parseFloat(rate);
    const t = parseFloat(tenure);
    if (!principal || !rate || !tenure) return null;
    if (isNaN(p) || p <= 0 || isNaN(r) || r <= 0 || isNaN(t) || t <= 0) return null;
    return calculateEMI(p, r, t);
  }, [principal, rate, tenure]);

  const interestPct = result
    ? ((result.totalInterest / result.principal) * 100).toFixed(1)
    : 0;

  const principalPct = result
    ? ((result.principal / result.totalPayment) * 100).toFixed(1)
    : 0;

  const copyText = result
    ? `EMI Calculator Result\nLoan Amount: ${formatINR(result.principal)}\nAnnual Interest Rate: ${result.annualRate}%\nTenure: ${result.tenureYears} years (${result.tenureMonths} months)\nMonthly EMI: ${formatINR(result.monthlyEMI)}\nTotal Interest: ${formatINR(result.totalInterest)}\nTotal Payment: ${formatINR(result.totalPayment)}`
    : '';

  const numericInput = (setter, field) => (e) => {
    const val = e.target.value;
    if (val === '' || /^\d*\.?\d*$/.test(val)) {
      setter(val);
      if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="space-y-6">
      {/* Inputs */}
      <div className="grid grid-cols-1 gap-5">
        <div>
          <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
            Loan Amount (₹)
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted font-mono text-sm font-semibold">₹</span>
            <input
              type="number"
              inputMode="decimal"
              className="calc-input pl-8"
              placeholder="e.g. 500000"
              value={principal}
              onChange={numericInput(setPrincipal, 'principal')}
            />
          </div>
          {errors.principal && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-rose">
              <AlertCircle size={11} /> {errors.principal}
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
              Annual Rate (%)
            </label>
            <div className="relative">
              <input
                type="number"
                inputMode="decimal"
                className="calc-input pr-8"
                placeholder="e.g. 8.5"
                value={rate}
                onChange={numericInput(setRate, 'rate')}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted font-mono text-sm">%</span>
            </div>
            {errors.rate && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-rose">
                <AlertCircle size={11} /> {errors.rate}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
              Tenure (Years)
            </label>
            <div className="relative">
              <input
                type="number"
                inputMode="decimal"
                className="calc-input pr-10"
                placeholder="e.g. 5"
                value={tenure}
                onChange={numericInput(setTenure, 'tenure')}
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted font-mono text-xs">yrs</span>
            </div>
            {errors.tenure && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-rose">
                <AlertCircle size={11} /> {errors.tenure}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Result */}
      {result ? (
        <div className="space-y-3">
          {/* EMI Hero */}
          <div className="bg-accent-dim border border-accent/30 rounded-2xl p-5 text-center shadow-glow">
            <p className="text-xs font-semibold text-accent-light uppercase tracking-widest mb-1">Monthly EMI</p>
            <p className="font-mono font-bold text-3xl text-white">{formatINR(result.monthlyEMI)}</p>
            <p className="text-text-muted text-xs mt-1">for {result.tenureMonths} months</p>
          </div>

          {/* Details */}
          <div className="bg-slate border border-border rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <h3 className="text-sm font-semibold text-text-muted">Full Breakdown</h3>
              <CopyButton textToCopy={copyText} />
            </div>
            <div className="px-5 py-1 divide-y divide-border">
              <div className="result-row">
                <span className="result-label">Loan Amount</span>
                <span className="result-value">{formatINR(result.principal)}</span>
              </div>
              <div className="result-row">
                <span className="result-label">Annual Rate</span>
                <span className="result-value">{result.annualRate}%</span>
              </div>
              <div className="result-row">
                <span className="result-label">Tenure</span>
                <span className="result-value">{result.tenureYears} yrs ({result.tenureMonths} months)</span>
              </div>
              <div className="result-row">
                <span className="result-label">Total Interest</span>
                <span className="result-value text-rose">{formatINR(result.totalInterest)}</span>
              </div>
              <div className="result-row !border-0 py-4">
                <span className="text-sm font-bold text-text">Total Payment</span>
                <span className="font-mono font-bold text-lg text-emerald">{formatINR(result.totalPayment)}</span>
              </div>
            </div>
          </div>

          {/* Visual split bar */}
          <div className="bg-slate border border-border rounded-2xl p-5">
            <p className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">Payment Composition</p>
            <div className="flex rounded-full overflow-hidden h-3 mb-3">
              <div
                className="bg-accent transition-all duration-500"
                style={{ width: `${principalPct}%` }}
              />
              <div
                className="bg-rose transition-all duration-500"
                style={{ width: `${100 - principalPct}%` }}
              />
            </div>
            <div className="flex justify-between text-xs">
              <span className="flex items-center gap-1.5">
                <span className="inline-block w-2.5 h-2.5 rounded-sm bg-accent" />
                <span className="text-text-muted">Principal <span className="text-text font-semibold">{principalPct}%</span></span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block w-2.5 h-2.5 rounded-sm bg-rose" />
                <span className="text-text-muted">Interest <span className="text-text font-semibold">{(100 - principalPct).toFixed(1)}%</span></span>
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-slate border border-dashed border-border rounded-2xl p-8 text-center">
          <p className="text-text-muted text-sm">Enter loan details to compute your EMI</p>
        </div>
      )}
    </div>
  );
}
