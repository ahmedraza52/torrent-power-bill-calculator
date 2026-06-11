import { useState, useEffect } from 'react'
import { Calculator, Zap, Info } from 'lucide-react'
import { calculateBill } from './utils/calculator'

function App() {
  const [category, setCategory] = useState('RGP')
  const [billingCycle, setBillingCycle] = useState('1 Month')
  const [phase, setPhase] = useState('Single Phase')
  const [load, setLoad] = useState(1)
  const [units, setUnits] = useState(0)
  const [isHostel, setIsHostel] = useState(false)
  const [billResult, setBillResult] = useState(null)

  useEffect(() => {
    const result = calculateBill({ category, billingCycle, phase, load, units, isHostel })
    setBillResult(result)
  }, [category, billingCycle, phase, load, units, isHostel])

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center p-3 bg-brand-100 rounded-full text-brand-600 mb-2">
            <Zap size={32} />
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900">Torrent Power Bill Calculator</h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Instantly calculate your electricity bill based on the latest tariff rules, including bimonthly adjustments and exact tax logic.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Input Section */}
          <div className="lg:col-span-5 card p-6 space-y-6">
            <div>
              <h2 className="text-xl font-semibold flex items-center gap-2 mb-6 text-slate-800">
                <Calculator className="text-brand-500" size={24} />
                Bill Details
              </h2>
            </div>

            <div className="space-y-5">
              {/* Category */}
              <div>
                <label className="label-text">Category</label>
                <select 
                  className="input-field"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="RGP">RGP Residential</option>
                  <option value="GLP">GLP</option>
                  <option value="BPL">BPL</option>
                  <option value="Non-RGP">Non-RGP (Commercial)</option>
                </select>
              </div>

              {/* Hostel Toggle (Only for GLP) */}
              {category === 'GLP' && (
                <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <input
                    type="checkbox"
                    id="hostel"
                    checked={isHostel}
                    onChange={(e) => setIsHostel(e.target.checked)}
                    className="w-4 h-4 text-brand-600 rounded focus:ring-brand-500 border-slate-300"
                  />
                  <label htmlFor="hostel" className="text-sm font-medium text-slate-700">
                    Is Educational Institution / Hostel?
                  </label>
                </div>
              )}

              {/* Billing Cycle */}
              <div>
                <label className="label-text flex items-center justify-between">
                  Billing Cycle
                  <span className="group relative inline-block cursor-help">
                    <Info size={16} className="text-slate-400 hover:text-slate-600" />
                    <div className="opacity-0 w-64 bg-slate-800 text-white text-xs rounded p-2 absolute z-10 bottom-full left-1/2 -translate-x-1/2 mb-2 pointer-events-none transition-opacity group-hover:opacity-100">
                      2 Months cycle doubles the fixed charges and energy slab limits to protect from higher brackets.
                    </div>
                  </span>
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {['1 Month', '2 Months'].map((cycle) => (
                    <button
                      key={cycle}
                      className={`py-2 px-4 rounded-lg border text-sm font-medium transition-colors ${
                        billingCycle === cycle 
                          ? 'bg-brand-50 border-brand-500 text-brand-700 ring-1 ring-brand-500' 
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                      onClick={() => setBillingCycle(cycle)}
                    >
                      {cycle}
                    </button>
                  ))}
                </div>
              </div>

              {/* Phase */}
              <div>
                <label className="label-text">Phase Type</label>
                <div className="grid grid-cols-2 gap-3">
                  {['Single Phase', 'Three Phase'].map((p) => (
                    <button
                      key={p}
                      className={`py-2 px-4 rounded-lg border text-sm font-medium transition-colors ${
                        phase === p 
                          ? 'bg-brand-50 border-brand-500 text-brand-700 ring-1 ring-brand-500' 
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                      onClick={() => setPhase(p)}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Connected Load */}
                <div>
                  <label className="label-text">Load (kW)</label>
                  <input
                    type="number"
                    min="1"
                    className="input-field"
                    value={load}
                    onChange={(e) => setLoad(Number(e.target.value))}
                  />
                </div>

                {/* Units Consumed */}
                <div>
                  <label className="label-text">Units Consumed</label>
                  <input
                    type="number"
                    min="0"
                    className="input-field"
                    value={units}
                    onChange={(e) => setUnits(Number(e.target.value))}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-7">
            {billResult && (
              <div className="card overflow-hidden">
                {/* Highlight Payable Amount */}
                <div className="bg-brand-900 text-white p-8 text-center relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-brand-800 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 opacity-50"></div>
                  <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-800 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3 opacity-50"></div>
                  
                  <div className="relative z-10">
                    <p className="text-brand-100 font-medium mb-1 tracking-wide uppercase text-sm">Total Payable Amount</p>
                    <div className="text-5xl md:text-6xl font-bold tracking-tight">
                      <span className="text-brand-300 mr-1 font-normal">₹</span>
                      {billResult.finalAmount.toFixed(2)}
                    </div>
                  </div>
                </div>

                {/* Bill Breakdown Table */}
                <div className="p-6 md:p-8 bg-white">
                  <h3 className="text-lg font-semibold border-b border-slate-100 pb-4 mb-4 text-slate-800">
                    Bill Calculation Breakdown
                  </h3>
                  
                  <div className="space-y-4 text-sm md:text-base">
                    
                    {/* Energy Charges line */}
                    <div className="flex justify-between items-start py-2">
                      <div className="space-y-1">
                        <div className="font-medium text-slate-700">Energy Charges (A)</div>
                        {billResult.energySlabsBreakdown.length > 0 && (
                          <div className="pl-3 border-l-2 border-slate-100 space-y-1 mt-2">
                            {billResult.energySlabsBreakdown.map((slab, i) => (
                              <div key={i} className="text-xs text-slate-500 flex items-center justify-between gap-4">
                                <span>{slab.units.toFixed(2)} units @ ₹{slab.rate.toFixed(2)} ({slab.label})</span>
                                <span>₹{slab.charge.toFixed(2)}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="font-semibold text-slate-900">₹{billResult.energyCharges.toFixed(2)}</div>
                    </div>

                    <div className="flex justify-between py-2 border-t border-slate-100 border-dashed">
                      <span className="text-slate-600">Fixed Charges (B)</span>
                      <span className="font-medium text-slate-900">₹{billResult.fixedCharges.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between py-2 border-t border-slate-100 border-dashed">
                      <span className="text-slate-600">Base FPPAS @ ₹3.72/unit (C)</span>
                      <span className="font-medium text-slate-900">₹{billResult.baseFPPAS.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between py-2 border-t border-slate-100 border-dashed">
                      <span className="text-slate-600">Incremental FPPAS @ 3.40% of (A+B+C)</span>
                      <span className="font-medium text-slate-900">₹{billResult.incrementalFPPAS.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between py-3 border-t border-slate-200 bg-slate-50 -mx-6 md:-mx-8 px-6 md:px-8 font-semibold">
                      <span className="text-slate-800">Total Before Tax</span>
                      <span className="text-slate-900">₹{billResult.totalBeforeTax.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between py-3 border-t border-slate-200">
                      <div className="flex items-center gap-2 text-slate-600">
                        <span>Government Duty</span>
                        <span className="px-2 py-0.5 rounded text-xs font-medium bg-brand-100 text-brand-700">
                          {billResult.dutyPercentage}%
                        </span>
                      </div>
                      <span className="font-medium text-slate-900">₹{billResult.govtDuty.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between py-4 border-t-2 border-slate-900 text-lg font-bold">
                      <span className="text-slate-900">Final Bill Amount</span>
                      <span className="text-slate-900">₹{billResult.finalAmount.toFixed(2)}</span>
                    </div>

                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
