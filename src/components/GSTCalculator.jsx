import { useState, useMemo } from 'react';
import { calculateGST, formatINR } from '../utils';
import CopyButton from './CopyButton';
import { AlertCircle } from 'lucide-react';

const GST_PRESETS = [5, 12, 18, 28];

export default function GSTCalculator() {
  const [amount, setAmount] = useState('');
  const [gstRate, setGstRate] = useState('18');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    const a = parseFloat(amount);
    const g = parseFloat(gstRate);
    if (!amount) errs.amount = 'Amount is required';
    else if (isNaN(a) || a <= 0) errs.amount = 'Enter a valid positive amount';
    if (!gstRate) errs.gstRate = 'GST rate is required';
    else if (isNaN(g) || g < 0 || g > 100) errs.gstRate = 'GST rate must be 0–100%';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const result = useMemo(() => {
    if (!amount || !gstRate) return null;
    const a = parseFloat(amount);
    const g = parseFloat(gstRate);
    if (isNaN(a) || a <= 0 || isNaN(g) || g < 0) return null;
    return calculateGST(a, g);
  }, [amount, gstRate]);

  const copyText = result
    ? `GST Calculator Result\nBase Amount: ${formatINR(result.baseAmount)}\nGST Rate: ${result.gstRate}%\nCGST (${result.gstRate / 2}%): ${formatINR(result.cgst)}\nSGST (${result.gstRate / 2}%): ${formatINR(result.sgst)}\nTotal GST: ${formatINR(result.gstAmount)}\nFinal Amount: ${formatINR(result.totalAmount)}`
    : '';

  const handleAmountChange = (e) => {
    const val = e.target.value;
    if (val === '' || /^\d*\.?\d*$/.test(val)) {
      setAmount(val);
      if (errors.amount) setErrors(prev => ({ ...prev, amount: undefined }));
    }
  };

  const handleRateChange = (e) => {
    const val = e.target.value;
    if (val === '' || /^\d*\.?\d*$/.test(val)) {
      setGstRate(val);
      if (errors.gstRate) setErrors(prev => ({ ...prev, gstRate: undefined }));
    }
  };

  return (
    <div className="space-y-6">
      {/* Inputs */}
      <div className="grid grid-cols-1 gap-5">
        <div>
          <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
            Base Amount (₹)
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted font-mono text-sm font-semibold">₹</span>
            <input
              type="number"
              inputMode="decimal"
              className="calc-input pl-8"
              placeholder="e.g. 10000"
              value={amount}
              onChange={handleAmountChange}
            />
          </div>
          {errors.amount && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-rose">
              <AlertCircle size={11} /> {errors.amount}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
            GST Rate (%)
          </label>
          <div className="flex gap-2 mb-2.5">
            {GST_PRESETS.map(rate => (
              <button
                key={rate}
                onClick={() => { setGstRate(String(rate)); setErrors(prev => ({ ...prev, gstRate: undefined })); }}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-all duration-150
                  ${gstRate === String(rate)
                    ? 'bg-accent border-accent text-white'
                    : 'border-border text-text-muted hover:border-accent/50 hover:text-text'
                  }`}
              >
                {rate}%
              </button>
            ))}
          </div>
          <div className="relative">
            <input
              type="number"
              inputMode="decimal"
              className="calc-input pr-8"
              placeholder="Custom rate"
              value={gstRate}
              onChange={handleRateChange}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted font-mono text-sm">%</span>
          </div>
          {errors.gstRate && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-rose">
              <AlertCircle size={11} /> {errors.gstRate}
            </p>
          )}
        </div>
      </div>

      {/* Result */}
      {result ? (
        <div className="bg-slate border border-border rounded-2xl overflow-hidden shadow-glow">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-accent-dim">
            <h3 className="text-sm font-semibold text-accent-light">GST Breakdown</h3>
            <CopyButton textToCopy={copyText} />
          </div>
          <div className="px-5 py-1 divide-y divide-border">
            <div className="result-row">
              <span className="result-label">Base Amount</span>
              <span className="result-value text-text">{formatINR(result.baseAmount)}</span>
            </div>
            <div className="result-row">
              <span className="result-label">CGST ({result.gstRate / 2}%)</span>
              <span className="result-value text-gold">{formatINR(result.cgst)}</span>
            </div>
            <div className="result-row">
              <span className="result-label">SGST ({result.gstRate / 2}%)</span>
              <span className="result-value text-gold">{formatINR(result.sgst)}</span>
            </div>
            <div className="result-row">
              <span className="result-label">Total GST ({result.gstRate}%)</span>
              <span className="result-value text-gold font-bold">{formatINR(result.gstAmount)}</span>
            </div>
            <div className="result-row !border-0 py-4">
              <span className="text-sm font-bold text-text">Final Amount</span>
              <span className="font-mono font-bold text-lg text-emerald">{formatINR(result.totalAmount)}</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-slate border border-dashed border-border rounded-2xl p-8 text-center">
          <p className="text-text-muted text-sm">Enter amount and GST rate to see the breakdown</p>
        </div>
      )}
    </div>
  );
}
