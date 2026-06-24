import { useState } from 'react';
import GSTCalculator from './components/GSTCalculator';
import EMICalculator from './components/EMICalculator';
import { Calculator, Percent, ExternalLink, Mail, Code2 } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('gst');

  return (
    <div className="min-h-screen bg-ink flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-slate/50 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <span className="font-bold text-white text-sm">₹</span>
            </div>
            <div>
              <p className="font-bold text-text text-sm leading-tight">Smart Calculator</p>
              <p className="text-text-muted text-xs">GST & EMI</p>
            </div>
          </div>
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gold-dim border border-gold/30 
                       text-gold text-xs font-bold hover:bg-gold hover:text-ink transition-all duration-200 
                       shadow-glow-gold group"
          >
            Built for Digital Heroes
            <ExternalLink size={11} className="group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-8">
        {/* Hero */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">
            <span className="text-gradient">Smart GST & EMI</span>
            <br />
            <span className="text-text">Calculator</span>
          </h1>
          <p className="text-text-muted text-sm max-w-sm mx-auto">
            Instant calculations with Indian currency formatting. No sign-up, no fluff.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-slate border border-border rounded-2xl p-1.5 mb-6 gap-1.5">
          <button
            onClick={() => setActiveTab('gst')}
            className={`tab-btn flex items-center justify-center gap-2 ${
              activeTab === 'gst' ? 'tab-active' : 'tab-inactive'
            }`}
          >
            <Percent size={15} />
            GST Calculator
          </button>
          <button
            onClick={() => setActiveTab('emi')}
            className={`tab-btn flex items-center justify-center gap-2 ${
              activeTab === 'emi' ? 'tab-active' : 'tab-inactive'
            }`}
          >
            <Calculator size={15} />
            EMI Calculator
          </button>
        </div>

        {/* Calculator Panel */}
        <div className="bg-slate border border-border rounded-2xl p-5 sm:p-6 shadow-glow">
          <div className="flex items-center gap-2 mb-6">
            {activeTab === 'gst' ? (
              <>
                <div className="w-7 h-7 rounded-lg bg-gold-dim border border-gold/30 flex items-center justify-center">
                  <Percent size={13} className="text-gold" />
                </div>
                <div>
                  <p className="text-sm font-bold text-text">GST Calculator</p>
                  <p className="text-text-muted text-xs">Compute CGST, SGST & final amount</p>
                </div>
              </>
            ) : (
              <>
                <div className="w-7 h-7 rounded-lg bg-emerald-dim border border-emerald/30 flex items-center justify-center">
                  <Calculator size={13} className="text-emerald" />
                </div>
                <div>
                  <p className="text-sm font-bold text-text">EMI Calculator</p>
                  <p className="text-text-muted text-xs">Monthly EMI & total interest payable</p>
                </div>
              </>
            )}
          </div>

          {activeTab === 'gst' ? <GSTCalculator /> : <EMICalculator />}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-auto">
        <div className="max-w-2xl mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-accent-dim border border-accent/30 flex items-center justify-center">
                <Code2 size={15} className="text-accent" />
              </div>
              <div>
                <p className="text-sm font-bold text-text">Raj Srivastav</p>
                <p className="text-text-muted text-xs">Full-Stack & GenAI Engineer</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="mailto:your-email@example.com"
                className="flex items-center gap-1.5 text-text-muted hover:text-accent text-xs transition-colors duration-200"
              >
                <Mail size={12} />
                srivastavraj344@example.com
              </a>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
            <p className="text-text-muted text-xs">
              © {new Date().getFullYear()} Raj Srivastav · Smart GST & EMI Calculator
            </p>
            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold text-xs hover:underline font-medium"
            >
              Digital Heroes Co.
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
