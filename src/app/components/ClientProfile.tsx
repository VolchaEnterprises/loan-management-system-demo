import { Phone, Mail, MapPin, ShieldCheck, AlertCircle, Lock, Calendar, CreditCard, ChevronLeft } from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function ClientProfile() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center gap-4 mb-8">
        <Link to="/admin" className="p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
          <ChevronLeft className="w-5 h-5 text-slate-600" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Client Profile & KYC</h1>
          <p className="text-slate-500 mt-1 text-sm">Detailed client evaluation and device management.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex flex-col items-center text-center">
            <div className="relative mb-4">
              <div className="w-24 h-24 rounded-full border-4 border-slate-100 overflow-hidden">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1655249493799-9cee4fe983bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHdvbWFuJTIwcG9ydHJhaXQlMjBoZWFkc2hvdHxlbnwxfHx8fDE3NzQ3MjAwNjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                  alt="Client Portrait" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute bottom-1 right-1 w-5 h-5 bg-emerald-500 border-2 border-white rounded-full shadow-sm"></div>
            </div>
            <h2 className="text-xl font-bold text-slate-900">Eleanor Vance</h2>
            <p className="text-sm text-slate-500 mb-4">ID: CL-84920</p>
            
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider rounded-full border border-emerald-200 mb-6">
              <ShieldCheck className="w-3.5 h-3.5" />
              Low Risk
            </span>

            <div className="w-full space-y-4 text-left border-t border-slate-100 pt-6">
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Phone className="w-4 h-4 text-slate-400" />
                +1 (555) 019-2834
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Mail className="w-4 h-4 text-slate-400" />
                eleanor.v@example.com
              </div>
              <div className="flex items-start gap-3 text-sm text-slate-600">
                <MapPin className="w-4 h-4 text-slate-400 mt-0.5" />
                <span>1244 Market St.<br/>San Francisco, CA</span>
              </div>
            </div>

            <div className="w-full mt-6 bg-slate-50 border border-slate-200 rounded-lg p-4 text-left">
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-2">Credit Evaluation</p>
              <div className="flex justify-between items-end mb-2">
                <span className="text-2xl font-black text-slate-900">780</span>
                <span className="text-emerald-600 font-bold text-sm">Approved</span>
              </div>
              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-[85%] rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Body */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden min-h-[600px] flex flex-col">
            
            {/* Tabs */}
            <div className="flex border-b border-slate-200 bg-slate-50/50 px-2 pt-2">
              {['Personal Info', 'Device Details', 'Documents', 'Payment History'].map((tab) => (
                <button 
                  key={tab}
                  className={`px-6 py-3 text-sm font-semibold transition-colors border-b-2 ${
                    tab === 'Device Details' 
                      ? 'border-orange-500 text-orange-600 bg-white' 
                      : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Active Tab Content: Device Details */}
            <div className="flex-1 p-8">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">Active Financed Device</h3>
                  <p className="text-sm text-slate-500">Managed via Jaza Loan Management MDM Platform.</p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider rounded-full border border-emerald-200">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Active / Secure
                </span>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-10">
                <div className="bg-slate-50 p-5 rounded-lg border border-slate-200">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Device Model</p>
                  <p className="text-slate-900 font-bold text-lg">iPhone 15 Pro Max</p>
                  <p className="text-sm text-slate-600 mt-1">256GB - Titanium Blue</p>
                </div>
                <div className="bg-slate-50 p-5 rounded-lg border border-slate-200">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Serial Number / IMEI</p>
                  <p className="text-slate-900 font-bold text-lg font-mono">3582 0411 9832 104</p>
                  <p className="text-sm text-slate-600 mt-1">S/N: C02XG54YJGH5</p>
                </div>
                <div className="bg-slate-50 p-5 rounded-lg border border-slate-200 flex items-start gap-4">
                  <Calendar className="w-6 h-6 text-slate-400 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Activation Date</p>
                    <p className="text-slate-900 font-bold">Oct 14, 2023</p>
                    <p className="text-sm text-slate-600 mt-0.5">11 Months Remaining</p>
                  </div>
                </div>
                <div className="bg-slate-50 p-5 rounded-lg border border-slate-200 flex items-start gap-4">
                  <CreditCard className="w-6 h-6 text-slate-400 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Monthly Obligation</p>
                    <p className="text-slate-900 font-bold">KES 5,950 / mo</p>
                    <p className="text-sm text-emerald-600 font-medium mt-0.5">Next Due: Nov 14</p>
                  </div>
                </div>
              </div>

              <div className="bg-orange-50 border border-orange-200 rounded-xl p-6 relative overflow-hidden">
                <div className="flex justify-between items-center relative z-10">
                  <div>
                    <h4 className="text-orange-900 font-bold mb-1 flex items-center gap-2">
                      <AlertCircle className="w-5 h-5" />
                      Critical Action
                    </h4>
                    <p className="text-orange-800 text-sm">
                      Locking this device restricts all usage until payment is resolved.
                    </p>
                  </div>
                  <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg shadow-sm transition-colors flex items-center gap-2 group">
                    <Lock className="w-4 h-4" />
                    REMOTE LOCK DEVICE
                  </button>
                </div>
                <Lock className="absolute -right-8 -bottom-10 w-48 h-48 text-orange-500 opacity-10 rotate-12" />
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
