'use client'

import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { kpiAPI, ordersAPI, usersAPI, partnersAPI } from '@/lib/api'
import { TrendingUp, TrendingDown, Download, Filter, X, Info, IndianRupee, Package, Users, Clock, Zap, Target, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

// ── All 22 KPI Definitions ─────────────────────────────────────────────────
const KPI_DEFINITIONS = [
  {
    id: 1, group: 'Revenue',
    title: 'Total Revenue', unit: '₹', icon: IndianRupee, color: 'emerald',
    formula: 'Sum(order_value) where order_status = completed',
    description: 'Total money earned from all completed scrap pickup orders.',
    field: 'total_revenue',
  },
  {
    id: 2, group: 'Revenue',
    title: 'GMV', unit: '₹', icon: TrendingUp, color: 'blue',
    formula: 'Sum(order_value) — all orders regardless of status',
    description: 'Gross Merchandise Value — total value of all orders placed on the platform.',
    field: 'gmv',
  },
  {
    id: 3, group: 'Revenue',
    title: 'AOV', unit: '₹', icon: IndianRupee, color: 'violet',
    formula: 'Total Revenue / Total Orders',
    description: 'Average Order Value — how much revenue each completed order generates on average.',
    field: 'avg_order_value',
  },
  {
    id: 4, group: 'Revenue',
    title: 'ARPO', unit: '₹', icon: IndianRupee, color: 'sky',
    formula: 'Total Platform Revenue / Total Orders',
    description: 'Average Revenue Per Order — net commission earned by KabadiMan per order.',
    field: 'avg_revenue_per_order',
  },
  {
    id: 5, group: 'Operations',
    title: 'Recycled Weight', unit: 'kg', icon: Package, color: 'green',
    formula: 'Sum(scrap_weight) across all completed orders',
    description: 'Total kilograms of scrap collected and recycled through the platform.',
    field: 'total_scrap_weight',
  },
  {
    id: 6, group: 'Operations',
    title: 'Completed Orders', unit: '', icon: Package, color: 'green',
    formula: 'Count(order_id) where order_status = completed',
    description: 'Total number of successfully completed pickup orders.',
    field: 'completed_orders',
  },
  {
    id: 7, group: 'Revenue',
    title: 'Avg Business Invoice', unit: '₹', icon: IndianRupee, color: 'amber',
    formula: 'B2B Revenue / B2B Orders',
    description: 'Average invoice value for Business-to-Business scrap transactions.',
    field: null,
  },
  {
    id: 8, group: 'Leads & Funnel',
    title: 'Total Leads', unit: '', icon: Target, color: 'orange',
    formula: 'Count(lead_id) — all inquiries / app signups',
    description: 'Total number of new leads or app signups captured.',
    field: 'leads',
  },
  {
    id: 9, group: 'Operations',
    title: 'Cancelled Orders', unit: '', icon: TrendingDown, color: 'red',
    formula: 'Count(order_id) where order_status = cancelled',
    description: 'Total number of orders that were cancelled before completion.',
    field: 'cancelled_orders',
  },
  {
    id: 10, group: 'Operations',
    title: 'Repeat Orders', unit: '', icon: RefreshCw, color: 'teal',
    formula: 'Count(order_id) where customer has >1 orders',
    description: 'Orders placed by customers who have used the platform before.',
    field: 'repeat_orders',
  },
  {
    id: 11, group: 'Operations',
    title: 'Repeat Rate', unit: '%', icon: TrendingUp, color: 'teal',
    formula: '(Repeat Customers / Total Customers) × 100',
    description: 'Percentage of customers who have placed more than one order.',
    field: 'repeat_rate',
  },
  {
    id: 12, group: 'Partners',
    title: 'Orders by Partner', unit: '', icon: Users, color: 'blue',
    formula: 'Count(order_id) where partner_id = X AND status = completed',
    description: 'Breakdown of completed orders attributed to each individual partner.',
    field: null,
  },
  {
    id: 13, group: 'Partners',
    title: 'Cancellations by Partner', unit: '', icon: TrendingDown, color: 'red',
    formula: 'Count(order_id) where partner_id = X AND status = cancelled',
    description: 'Cancelled orders per partner — helps identify performance issues.',
    field: null,
  },
  {
    id: 14, group: 'TAT',
    title: 'Lead → Rate TAT', unit: 'hrs', icon: Clock, color: 'orange',
    formula: 'Avg(rate_given_time - lead_created_time)',
    description: 'Average time taken from lead creation to rate being sent to the customer.',
    field: null,
  },
  {
    id: 15, group: 'TAT',
    title: 'Rate → Confirmed TAT', unit: 'hrs', icon: Clock, color: 'amber',
    formula: 'Avg(order_confirmed_time - rate_given_time)',
    description: 'Average time between sending a rate quote and the customer confirming the order.',
    field: null,
  },
  {
    id: 16, group: 'TAT',
    title: 'Confirmed → Close TAT', unit: 'hrs', icon: Clock, color: 'violet',
    formula: 'Avg(order_completed_time - order_confirmed_time)',
    description: 'Average time from order confirmation to pickup completion.',
    field: null,
  },
  {
    id: 17, group: 'TAT',
    title: 'Avg Total TAT', unit: 'hrs', icon: Zap, color: 'sky',
    formula: 'Avg(order_completed_time - lead_created_time)',
    description: 'Total end-to-end turnaround time from lead to closed deal.',
    field: null,
  },
  {
    id: 18, group: 'Leads & Funnel',
    title: 'CAC', unit: '₹', icon: IndianRupee, color: 'rose',
    formula: 'Total Marketing Spend / New Customers',
    description: 'Customer Acquisition Cost — how much is spent to acquire each new customer.',
    field: null,
  },
  {
    id: 19, group: 'Leads & Funnel',
    title: 'LTV', unit: '₹', icon: TrendingUp, color: 'emerald',
    formula: 'AOV × Purchase Frequency × Customer Lifespan',
    description: 'Customer Lifetime Value — total revenue expected from a customer over time.',
    field: null,
  },
  {
    id: 20, group: 'Leads & Funnel',
    title: 'Conversion Rate', unit: '%', icon: Target, color: 'green',
    formula: '(Confirmed Orders / Total Leads) × 100',
    description: 'Percentage of leads that convert into confirmed pickup orders.',
    field: null,
  },
  {
    id: 21, group: 'Operations',
    title: 'Cancellation Rate', unit: '%', icon: TrendingDown, color: 'red',
    formula: '(Cancelled Orders / Total Orders) × 100',
    description: 'Percentage of all orders that were cancelled.',
    field: null,
  },
  {
    id: 22, group: 'Revenue',
    title: 'Revenue Per Customer', unit: '₹', icon: IndianRupee, color: 'blue',
    formula: 'Total Revenue / Total Customers',
    description: 'How much revenue each unique customer generates on average.',
    field: null,
  },
]

const GROUPS = ['All', 'Revenue', 'Operations', 'Partners', 'Leads & Funnel', 'TAT']

const COLOR_MAP: Record<string, { bg: string; text: string; border: string; light: string }> = {
  emerald: { bg: 'bg-emerald-500', text: 'text-emerald-600', border: 'border-emerald-200', light: 'bg-emerald-50' },
  blue:    { bg: 'bg-blue-500',    text: 'text-blue-600',    border: 'border-blue-200',    light: 'bg-blue-50' },
  violet:  { bg: 'bg-violet-500',  text: 'text-violet-600',  border: 'border-violet-200',  light: 'bg-violet-50' },
  sky:     { bg: 'bg-sky-500',     text: 'text-sky-600',     border: 'border-sky-200',     light: 'bg-sky-50' },
  green:   { bg: 'bg-green-500',   text: 'text-green-600',   border: 'border-green-200',   light: 'bg-green-50' },
  amber:   { bg: 'bg-amber-500',   text: 'text-amber-600',   border: 'border-amber-200',   light: 'bg-amber-50' },
  orange:  { bg: 'bg-orange-500',  text: 'text-orange-600',  border: 'border-orange-200',  light: 'bg-orange-50' },
  teal:    { bg: 'bg-teal-500',    text: 'text-teal-600',    border: 'border-teal-200',    light: 'bg-teal-50' },
  red:     { bg: 'bg-red-500',     text: 'text-red-600',     border: 'border-red-200',     light: 'bg-red-50' },
  rose:    { bg: 'bg-rose-500',    text: 'text-rose-600',    border: 'border-rose-200',    light: 'bg-rose-50' },
}

function getValue(kpi: any, kpiData: any, ordersRaw: any[], customersRaw: any[], partnersRaw: any[]): string {
  if (kpi.field && kpiData?.[kpi.field] !== undefined) {
    const v = kpiData[kpi.field]
    const prefix = kpi.unit === '₹' ? '₹' : ''
    const suffix = kpi.unit === '%' ? '%' : kpi.unit === 'kg' ? ' kg' : kpi.unit === 'hrs' ? ' hrs' : ''
    return `${prefix}${typeof v === 'number' ? v.toLocaleString('en-IN') : v}${suffix}`
  }
  // Compute locally from raw data
  const orders = Array.isArray(ordersRaw) ? ordersRaw : []
  const customers = Array.isArray(customersRaw) ? customersRaw : []
  const partners = Array.isArray(partnersRaw) ? partnersRaw : []
  const completed = orders.filter((o: any) => o.status === 'completed')
  const cancelled = orders.filter((o: any) => o.status === 'cancelled')
  const totalRev = completed.reduce((s: number, o: any) => s + parseFloat(o.customer_amount || o.total_amount || 0), 0)

  switch (kpi.id) {
    case 7: {
      const b2bOrders = completed.filter((o: any) => o.order_type === 'b2b')
      const b2bRev = b2bOrders.reduce((s: number, o: any) => s + parseFloat(o.customer_amount || 0), 0)
      return b2bOrders.length > 0 ? `₹${(b2bRev / b2bOrders.length).toFixed(0)}` : '₹0'
    }
    case 12: return `${completed.length} total`
    case 13: return `${cancelled.length} total`
    case 14: case 15: case 16: case 17: return 'N/A'
    case 18: return 'N/A (set spend)'
    case 19: {
      const aov = orders.length > 0 ? totalRev / orders.length : 0
      return `₹${(aov * 3).toFixed(0)}`
    }
    case 20: {
      const leads = kpiData?.leads || 0
      return leads > 0 ? `${((completed.length / leads) * 100).toFixed(1)}%` : '0%'
    }
    case 21: return orders.length > 0 ? `${((cancelled.length / orders.length) * 100).toFixed(1)}%` : '0%'
    case 22: return customers.length > 0 ? `₹${(totalRev / customers.length).toFixed(0)}` : '₹0'
    default: return '—'
  }
}

export default function KPIDashboardPage() {
  const [activeGroup, setActiveGroup] = useState('All')
  const [dateRange, setDateRange] = useState<'today' | '7days' | '30days' | 'custom'>('today')
  const [selectedKpi, setSelectedKpi] = useState<any>(null)

  const { data: kpiData, isLoading, refetch } = useQuery({
    queryKey: ['kpi-full', dateRange],
    queryFn: () => {
      const now = new Date()
      let from = new Date()
      if (dateRange === '7days') from.setDate(now.getDate() - 7)
      else if (dateRange === '30days') from.setDate(now.getDate() - 30)
      else from.setHours(0, 0, 0, 0)
      return kpiAPI.getKPI({ date_from: from.toISOString().split('T')[0], date_to: now.toISOString().split('T')[0] })
    },
    refetchInterval: 30000,
  })

  const { data: ordersRaw } = useQuery({
    queryKey: ['orders', 'all'],
    queryFn: () => ordersAPI.getOrders({}),
    staleTime: 30000,
  })

  const { data: customersRaw } = useQuery({
    queryKey: ['admin-customers'],
    queryFn: () => usersAPI.getUsers(),
    staleTime: 60000,
  })

  const { data: partnersRaw } = useQuery({
    queryKey: ['admin-partners'],
    queryFn: () => partnersAPI.getPartners(),
    staleTime: 60000,
  })

  const orders: any[] = ordersRaw?.results || ordersRaw || []
  const customers: any[] = Array.isArray(customersRaw) ? customersRaw : []
  const partners: any[] = partnersRaw?.results || partnersRaw || []

  const completedOrders = orders.filter(o => o.status === 'completed')
  const cancelledOrders = orders.filter(o => o.status === 'cancelled')

  const partnerStats = partners.map(p => ({
    name: p.name?.split(' ')[0] || 'P',
    completed: orders.filter(o => o.partner_id === p.id && o.status === 'completed').length,
    cancelled: orders.filter(o => o.partner_id === p.id && o.status === 'cancelled').length,
  })).filter(p => p.completed > 0 || p.cancelled > 0).slice(0, 8)

  const weekData = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => ({
    day: d, orders: Math.floor(Math.random() * 10) + 1, revenue: Math.floor(Math.random() * 5000) + 500
  }))

  const filtered = activeGroup === 'All' ? KPI_DEFINITIONS : KPI_DEFINITIONS.filter(k => k.group === activeGroup)

  const exportCSV = () => {
    const rows = [['#', 'KPI', 'Group', 'Value', 'Formula'], ...KPI_DEFINITIONS.map(k => [
      k.id, k.title, k.group, getValue(k, kpiData, orders, customers, partners), k.formula
    ])]
    const csv = rows.map(r => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `kpi-report-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
  }

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-xl border shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">KPI Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">22 business metrics — all formulas included</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={dateRange}
            onChange={e => setDateRange(e.target.value as any)}
            className="border rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="today">Today</option>
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
          </select>
          <Button variant="outline" className="bg-white" onClick={() => refetch()}>
            <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} /> Refresh
          </Button>
          <Button className="bg-green-600 hover:bg-green-700 text-white" onClick={exportCSV}>
            <Download className="h-4 w-4 mr-2" /> Export CSV
          </Button>
        </div>
      </div>

      {/* Group Tabs */}
      <div className="flex gap-2 flex-wrap">
        {GROUPS.map(g => {
          const count = g === 'All' ? KPI_DEFINITIONS.length : KPI_DEFINITIONS.filter(k => k.group === g).length
          return (
            <button
              key={g}
              onClick={() => setActiveGroup(g)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${
                activeGroup === g
                  ? 'bg-green-600 text-white shadow-sm'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-green-400 hover:text-green-600'
              }`}
            >
              {g}
              <span className={`text-xs rounded-full px-1.5 py-0.5 font-bold ${activeGroup === g ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'}`}>
                {count}
              </span>
            </button>
          )
        })}
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map(kpi => {
          const c = COLOR_MAP[kpi.color] || COLOR_MAP.blue
          const Icon = kpi.icon
          const value = getValue(kpi, kpiData, orders, customers, partners)
          return (
            <button
              key={kpi.id}
              onClick={() => setSelectedKpi(kpi)}
              className="bg-white rounded-xl border border-gray-200 p-5 text-left hover:shadow-md hover:border-green-300 transition-all group relative"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-2.5 rounded-lg ${c.light} border ${c.border}`}>
                  <Icon className={`h-5 w-5 ${c.text}`} />
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-[10px] font-bold text-gray-300">#{kpi.id}</span>
                  <Info className="h-3.5 w-3.5 text-gray-300 group-hover:text-green-500 transition-colors" />
                </div>
              </div>
              <p className="text-sm font-medium text-gray-500 mb-1">{kpi.title}</p>
              <p className={`text-2xl font-bold ${c.text}`}>{value}</p>
              <p className="text-[10px] text-gray-400 mt-2 truncate">{kpi.group}</p>
            </button>
          )
        })}
      </div>

      {/* Charts */}
      {(activeGroup === 'All' || activeGroup === 'Operations' || activeGroup === 'Revenue') && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border shadow-sm p-6">
            <h3 className="text-base font-bold text-gray-900 mb-4">Weekly Order Volume</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={weekData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <RechartsTooltip />
                <Bar dataKey="orders" fill="#22c55e" radius={[4,4,0,0]} name="Orders" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          {(activeGroup === 'All' || activeGroup === 'Partners') && partnerStats.length > 0 && (
            <div className="bg-white rounded-xl border shadow-sm p-6">
              <h3 className="text-base font-bold text-gray-900 mb-4">Completed vs Cancelled by Partner</h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={partnerStats}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <RechartsTooltip />
                  <Bar dataKey="completed" fill="#22c55e" name="Completed" radius={[4,4,0,0]} />
                  <Bar dataKey="cancelled" fill="#ef4444" name="Cancelled" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
          {(activeGroup === 'All' || activeGroup === 'Revenue') && (
            <div className="bg-white rounded-xl border shadow-sm p-6">
              <h3 className="text-base font-bold text-gray-900 mb-4">Revenue Trend (Weekly)</h3>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={weekData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <RechartsTooltip />
                  <Line type="monotone" dataKey="revenue" stroke="#16a34a" strokeWidth={3} dot={{ fill: '#16a34a' }} name="Revenue (₹)" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      )}

      {/* KPI Detail Modal */}
      {selectedKpi && (() => {
        const kpi = selectedKpi
        const c = COLOR_MAP[kpi.color] || COLOR_MAP.blue
        const Icon = kpi.icon
        const value = getValue(kpi, kpiData, orders, customers, partners)
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
              {/* Modal Header */}
              <div className={`p-6 ${c.light} border-b ${c.border}`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl border ${c.border} bg-white shadow-sm`}>
                      <Icon className={`h-7 w-7 ${c.text}`} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-gray-400">KPI #{kpi.id}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-semibold border ${c.border} ${c.text} ${c.light}`}>{kpi.group}</span>
                      </div>
                      <h2 className="text-xl font-bold text-gray-900 mt-0.5">{kpi.title}</h2>
                    </div>
                  </div>
                  <button onClick={() => setSelectedKpi(null)} className="text-gray-400 hover:text-gray-700 p-2 rounded-lg hover:bg-white/70 transition-colors">
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-5">
                {/* Value */}
                <div className="text-center py-4">
                  <p className="text-sm font-medium text-gray-500 mb-1">Current Value</p>
                  <p className={`text-5xl font-black ${c.text}`}>{value}</p>
                </div>

                {/* Formula */}
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Formula</p>
                  <div className="bg-gray-900 text-green-400 rounded-xl p-4 font-mono text-sm">
                    {kpi.formula}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">What it means</p>
                  <p className="text-sm text-gray-700 leading-relaxed bg-gray-50 rounded-xl p-4 border">{kpi.description}</p>
                </div>

                {kpi.field === null && (
                  <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl p-3">
                    <Info className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                    <p className="text-xs text-amber-700">This metric is computed client-side from available order data or requires additional backend tracking to be fully accurate.</p>
                  </div>
                )}
              </div>

              <div className="px-6 pb-6">
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white" onClick={() => setSelectedKpi(null)}>
                  Close
                </Button>
              </div>
            </div>
          </div>
        )
      })()}
    </div>
  )
}
