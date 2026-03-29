import { useState } from "react";
import { ChevronRight, ShieldCheck, Zap, RefreshCw } from "lucide-react";
import { Link } from "react-router";

export function Calculator() {
  const [months, setMonths] = useState(24);
  const [model, setModel] = useState("Pro Max 256GB");
  
  const cashPrice = 168000;
  const deposit = 25000;
  const principal = cashPrice - deposit;
  const interestRate = 0.08; // 8% APR
  
  // Simple amortization mock
  const monthlyRate = interestRate / 12;
  const monthlyInstallment = 
    (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / 
    (Math.pow(1 + monthlyRate, months) - 1);

  return (
    <div className="w-full flex items-center justify-center min-h-[calc(100vh-120px)]">
      <div className="bg-white border border-slate-200 shadow-xl rounded-2xl w-full max-w-5xl flex flex-col lg:flex-row overflow-hidden">
        
        {/* Left Side: Marketing & Selection */}
        <div className="flex-1 p-12 bg-slate-50 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-200 text-slate-700 text-xs font-semibold uppercase tracking-wider rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-orange-400"></span>
              Enterprise Financing
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6">
              Finance Your <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-500">Next Device</span>
            </h1>
            
            <p className="text-slate-500 text-lg leading-relaxed mb-10 max-w-md">
              Upgrade your tech infrastructure instantly. Keep cash flow healthy with transparent, flexible installments.
            </p>

            <div className="space-y-6 max-w-md">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-900">Select Brand</label>
                <select className="w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all shadow-sm">
                  <option>Apple</option>
                  <option>Samsung</option>
                  <option>Google</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-900">Device Model & Storage</label>
                <select 
                  className="w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all shadow-sm"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                >
                  <option value="Pro Max 256GB">iPhone 15 Pro Max - 256GB</option>
                  <option value="Pro 128GB">iPhone 15 Pro - 128GB</option>
                  <option value="Base 128GB">iPhone 15 - 128GB</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-slate-400 mt-0.5" />
              <p className="text-sm text-slate-600">Included MDM Protection</p>
            </div>
            <div className="flex items-start gap-3">
              <RefreshCw className="w-5 h-5 text-slate-400 mt-0.5" />
              <p className="text-sm text-slate-600">Easy Upgrades</p>
            </div>
          </div>
        </div>

        {/* Right Side: Calculator Card */}
        <div className="w-full lg:w-[480px] p-12 bg-white flex flex-col justify-center">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Payment Summary</h2>
            <p className="text-slate-500 text-sm">Review your custom financing plan.</p>
          </div>

          <div className="bg-slate-50 rounded-xl p-6 border border-slate-100 space-y-4 mb-8">
            <div className="flex justify-between items-center">
              <span className="text-slate-500 font-medium">Cash Price</span>
              <span className="text-slate-900 font-semibold">KES {cashPrice.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500 font-medium">Deposit Required (15%)</span>
              <span className="text-slate-900 font-semibold">KES {deposit.toLocaleString()}</span>
            </div>
            <div className="h-px bg-slate-200 w-full my-2"></div>
            <div className="flex justify-between items-center">
              <span className="text-slate-700 font-semibold">Financed Amount</span>
              <span className="text-slate-900 font-bold">KES {principal.toLocaleString()}</span>
            </div>
          </div>

          <div className="mb-10">
            <div className="flex justify-between items-end mb-4">
              <label className="text-sm font-semibold text-slate-900">Financing Period</label>
              <span className="text-slate-600 font-medium text-sm bg-slate-100 px-3 py-1 rounded-md">{months} Months</span>
            </div>
            <input 
              type="range" 
              min="6" 
              max="36" 
              step="6"
              value={months}
              onChange={(e) => setMonths(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-400 hover:accent-orange-500 transition-all"
            />
            <div className="flex justify-between mt-2 text-xs text-slate-400 font-medium">
              <span>6m</span>
              <span>12m</span>
              <span>18m</span>
              <span>24m</span>
              <span>30m</span>
              <span>36m</span>
            </div>
          </div>

          <div className="p-6 rounded-xl border border-orange-200 bg-orange-50 mb-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Zap className="w-16 h-16 text-orange-600" />
            </div>
            <div className="relative z-10">
              <p className="text-orange-900 text-sm font-semibold mb-1 uppercase tracking-wide">Monthly Installment</p>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-extrabold text-orange-500 tracking-tighter">KES {Math.round(monthlyInstallment).toLocaleString()}</span>
                <span className="text-orange-700 font-medium">/mo</span>
              </div>
              <p className="text-orange-700 text-xs mt-2 font-medium">Includes 8% APR. Taxes calculated at checkout.</p>
            </div>
          </div>

          <Link to="/admin/client/1">
            <button className="w-full bg-orange-400 hover:bg-orange-500 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg shadow-orange-400/20 flex items-center justify-center gap-2 group">
              Apply for Financing
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
          
          <p className="text-center text-xs text-slate-400 mt-4">
            Subject to credit approval. Terms apply.
          </p>
        </div>
      </div>
    </div>
  );
}
