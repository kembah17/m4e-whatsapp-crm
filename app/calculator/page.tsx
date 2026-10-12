"use client"

import { useState, useCallback } from "react"
import Link from "next/link"

interface CalculatorInputs {
  totalCustomers: number
  avgOrderValue: number
  purchaseFrequency: number
  dormantPercent: number
}

interface CalculatorResults {
  dormantCustomers: number
  dormantRevenue: number
  reactivatedCustomers: number
  reactivatedRevenue: number
  monthlyRevenue: number
  annualRevenue: number
  roi: number
}

const REACTIVATION_RATE = 0.15 // 15% conservative win-back estimate (industry research)
const MONTHS_IN_YEAR = 12

const industryPresets: Record<string, Partial<CalculatorInputs>> = {
  retail: { avgOrderValue: 15000, purchaseFrequency: 4, dormantPercent: 45 },
  restaurant: { avgOrderValue: 5000, purchaseFrequency: 12, dormantPercent: 55 },
  "real-estate": { avgOrderValue: 500000, purchaseFrequency: 1, dormantPercent: 70 },
  healthcare: { avgOrderValue: 25000, purchaseFrequency: 3, dormantPercent: 40 },
  professional: { avgOrderValue: 150000, purchaseFrequency: 2, dormantPercent: 50 },
  education: { avgOrderValue: 200000, purchaseFrequency: 2, dormantPercent: 35 },
  agriculture: { avgOrderValue: 50000, purchaseFrequency: 6, dormantPercent: 40 },
  manufacturing: { avgOrderValue: 250000, purchaseFrequency: 3, dormantPercent: 45 },
  hospitality: { avgOrderValue: 35000, purchaseFrequency: 4, dormantPercent: 50 },
}

function formatNaira(amount: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export default function CalculatorPage() {
  const [inputs, setInputs] = useState<CalculatorInputs>({
    totalCustomers: 500,
    avgOrderValue: 25000,
    purchaseFrequency: 4,
    dormantPercent: 45,
  })
  const [results, setResults] = useState<CalculatorResults | null>(null)
  const [selectedIndustry, setSelectedIndustry] = useState<string>("")
  const [showResults, setShowResults] = useState(false)

  const calculate = useCallback(() => {
    const dormantCustomers = Math.round(
      inputs.totalCustomers * (inputs.dormantPercent / 100)
    )
    const dormantRevenue =
      dormantCustomers * inputs.avgOrderValue * inputs.purchaseFrequency
    const reactivatedCustomers = Math.round(
      dormantCustomers * REACTIVATION_RATE
    )
    const reactivatedRevenue =
      reactivatedCustomers * inputs.avgOrderValue * inputs.purchaseFrequency
    const monthlyRevenue = Math.round(reactivatedRevenue / MONTHS_IN_YEAR)
    const annualRevenue = reactivatedRevenue
    const roi = Math.round((reactivatedRevenue / 2300000) * 100) // ROI based on Package 1 price

    setResults({
      dormantCustomers,
      dormantRevenue,
      reactivatedCustomers,
      reactivatedRevenue,
      monthlyRevenue,
      annualRevenue,
      roi,
    })
    setShowResults(true)
  }, [inputs])

  const handleIndustrySelect = (industry: string) => {
    setSelectedIndustry(industry)
    const preset = industryPresets[industry]
    if (preset) {
      setInputs((prev) => ({ ...prev, ...preset }))
    }
  }

  const handleInputChange = (field: keyof CalculatorInputs, value: string) => {
    const numValue = parseInt(value) || 0
    setInputs((prev) => ({ ...prev, [field]: numValue }))
    setShowResults(false)
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="section-dark py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <span className="text-xs uppercase tracking-[3px] font-medium text-accent-500 mb-4 block">
            Free Tool
          </span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-heading mb-6">
            How Much Revenue Is{" "}
            <span className="gradient-text-light">Hiding in Your Database?</span>
          </h1>
          <p className="text-base md:text-lg leading-relaxed text-neutral-400 max-w-2xl mx-auto">
            Most Nigerian businesses sit on millions in dormant customer revenue
            without knowing it. Enter your numbers below and see exactly what you
            could recover — in 60 seconds.
          </p>
        </div>
      </section>

      {/* Calculator */}
      <section className="section-light py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          {/* Industry Quick-Select */}
          <div className="mb-10">
            <h2 className="text-lg font-semibold font-heading text-neutral-800 mb-4">
              Quick start: Select your industry
            </h2>
            <div className="flex flex-wrap gap-2">
              {Object.keys(industryPresets).map((industry) => (
                <button
                  key={industry}
                  onClick={() => handleIndustrySelect(industry)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    selectedIndustry === industry
                      ? "bg-primary-600 text-white shadow-md"
                      : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200 border border-neutral-200"
                  }`}
                >
                  {industry.charAt(0).toUpperCase() +
                    industry.slice(1).replace("-", " ")}
                </button>
              ))}
            </div>
          </div>

          {/* Input Form */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-neutral-700">
                Total customers in your database
              </label>
              <input
                type="number"
                value={inputs.totalCustomers}
                onChange={(e) =>
                  handleInputChange("totalCustomers", e.target.value)
                }
                className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-white text-neutral-800 text-lg font-medium focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all"
                min={0}
              />
              <p className="text-xs text-neutral-500">
                Everyone who has ever bought from you
              </p>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-neutral-700">
                Average order value (NGN)
              </label>
              <input
                type="number"
                value={inputs.avgOrderValue}
                onChange={(e) =>
                  handleInputChange("avgOrderValue", e.target.value)
                }
                className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-white text-neutral-800 text-lg font-medium focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all"
                min={0}
                step={1000}
              />
              <p className="text-xs text-neutral-500">
                How much a typical customer spends per transaction
              </p>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-neutral-700">
                Purchase frequency (times per year)
              </label>
              <input
                type="number"
                value={inputs.purchaseFrequency}
                onChange={(e) =>
                  handleInputChange("purchaseFrequency", e.target.value)
                }
                className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-white text-neutral-800 text-lg font-medium focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all"
                min={1}
                max={365}
              />
              <p className="text-xs text-neutral-500">
                How often a customer typically buys from you per year
              </p>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-neutral-700">
                Estimated dormant customers (%)
              </label>
              <div className="relative">
                <input
                  type="range"
                  value={inputs.dormantPercent}
                  onChange={(e) =>
                    handleInputChange("dormantPercent", e.target.value)
                  }
                  className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
                  min={10}
                  max={90}
                  step={5}
                />
                <div className="flex justify-between mt-2">
                  <span className="text-xs text-neutral-500">10%</span>
                  <span className="text-lg font-bold text-primary-600">
                    {inputs.dormantPercent}%
                  </span>
                  <span className="text-xs text-neutral-500">90%</span>
                </div>
              </div>
              <p className="text-xs text-neutral-500">
                Customers who have not purchased in 6+ months
              </p>
            </div>
          </div>

          {/* Calculate Button */}
          <div className="text-center mb-12">
            <button
              onClick={calculate}
              className="btn-gold text-base px-10 py-4 rounded-full font-semibold"
            >
              Calculate My Hidden Revenue
            </button>
          </div>

          {/* Results */}
          {showResults && results && (
            <div className="animate-fadeIn">
              {/* Alert Banner */}
              <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-2xl p-6 mb-8">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-red-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-red-800">
                      You have {formatNaira(results.dormantRevenue)} in dormant
                      revenue
                    </h3>
                    <p className="text-sm text-red-700 mt-1">
                      That is {results.dormantCustomers.toLocaleString()} customers
                      who already know and trust your business — but have not
                      bought from you recently.
                    </p>
                  </div>
                </div>
              </div>

              {/* Revenue Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="card-premium bg-white text-center">
                  <p className="text-sm font-medium text-neutral-500 mb-2">
                    Potential Customers to Win Back
                  </p>
                  <p className="text-3xl font-bold text-primary-600">
                    {results.reactivatedCustomers.toLocaleString()}
                  </p>
                  <p className="text-xs text-neutral-500 mt-1">
                    Based on 15% conservative industry estimate
                  </p>
                </div>

                <div className="card-premium bg-white text-center">
                  <p className="text-sm font-medium text-neutral-500 mb-2">
                    Monthly Revenue Recovery
                  </p>
                  <p className="text-3xl font-bold text-green-600">
                    {formatNaira(results.monthlyRevenue)}
                  </p>
                  <p className="text-xs text-neutral-500 mt-1">
                    Additional revenue per month
                  </p>
                </div>

                <div className="card-premium bg-white text-center">
                  <p className="text-sm font-medium text-neutral-500 mb-2">
                    Annual Revenue Recovery
                  </p>
                  <p className="text-3xl font-bold text-accent-700">
                    {formatNaira(results.annualRevenue)}
                  </p>
                  <p className="text-xs text-neutral-500 mt-1">
                    {results.roi}% ROI on Package 1 investment
                  </p>
                </div>
              </div>

              {/* How It Works */}
              <div className="bg-neutral-50 rounded-2xl p-8 mb-8 border border-neutral-100">
                <h3 className="text-xl font-bold font-heading text-neutral-800 mb-4">
                  How we recover this revenue
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold text-sm">
                      1
                    </div>
                    <div>
                      <p className="font-semibold text-neutral-800 text-sm">
                        Database Audit
                      </p>
                      <p className="text-xs text-neutral-600">
                        We consolidate and segment your customer data by
                        recency, frequency, and value
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold text-sm">
                      2
                    </div>
                    <div>
                      <p className="font-semibold text-neutral-800 text-sm">
                        Targeted Outreach
                      </p>
                      <p className="text-xs text-neutral-600">
                        Personalised WhatsApp and email sequences tailored to
                        each customer segment
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold text-sm">
                      3
                    </div>
                    <div>
                      <p className="font-semibold text-neutral-800 text-sm">
                        Compounding Growth
                      </p>
                      <p className="text-xs text-neutral-600">
                        Reactivated customers fund new acquisition, creating a
                        growth loop
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="section-dark rounded-2xl p-8 md:p-12 text-center">
                <h3 className="text-2xl md:text-3xl font-bold font-heading mb-4">
                  Ready to recover{" "}
                  <span className="gradient-text-light">
                    {formatNaira(results.annualRevenue)}
                  </span>
                  ?
                </h3>
                <p className="text-neutral-400 mb-8 max-w-lg mx-auto">
                  Book a free business technology review. We will analyse your
                  actual customer data and show you a detailed recovery plan —
                  specific to your business.
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <Link href="/book" className="btn-gold">
                    Get Your Free Business Technology Review
                  </Link>
                  <Link href="/how-we-work" className="btn-outline">
                    See How This Works
                  </Link>
                </div>
              </div>

              {/* Fine Print */}
              <p className="text-xs text-neutral-400 text-center mt-6">
                Calculations use a conservative 15% customer win-back estimate based on
                published industry research into database reactivation campaigns.
                Actual results vary based on industry, data quality, and customer
                engagement. These are projections, not guarantees.
                ROI calculated against Package 1 (Customer Reactivation) at
                ₦2,000,000.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
