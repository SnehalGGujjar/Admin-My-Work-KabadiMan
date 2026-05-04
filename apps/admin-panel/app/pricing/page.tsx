'use client'

import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { pricingAPI } from '@/lib/api'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Input } from '@/components/ui/input'
import Link from 'next/link'
import {
  Download, Plus, MoreHorizontal, DollarSign,
  RefreshCw, AlertCircle, Edit, Save, X, Search, CheckCircle2
} from 'lucide-react'
import {
  DropdownMenu, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'

export default function PricingPage() {
  const qc = useQueryClient()
  const [activeTab, setActiveTab] = useState<'customer' | 'partner'>('customer')
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editValue, setEditValue] = useState<string>('')
  const [search, setSearch] = useState('')

  const { data: categories, isLoading, error, refetch } = useQuery({
    queryKey: ['admin-pricing'],
    queryFn: () => pricingAPI.getPricing(),
    refetchInterval: 30000,
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) =>
      pricingAPI.updatePricing(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-pricing'] })
      setEditingId(null)
      setEditValue('')
    },
  })

  const startEdit = (item: any) => {
    setEditingId(item.id)
    setEditValue(String(activeTab === 'customer' ? item.user_price : item.partner_price))
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditValue('')
  }

  const saveEdit = (id: number) => {
    const price = parseFloat(editValue)
    if (isNaN(price) || price < 0) return
    
    if (activeTab === 'customer') {
      updateMutation.mutate({ id, data: { user_price: price } })
    } else {
      updateMutation.mutate({ id, data: { partner_price: price } })
    }
  }

  const toggleStatus = (id: number, currentStatus: boolean) => {
    updateMutation.mutate({ id, data: { is_active: !currentStatus } })
  }

  const cats: any[] = Array.isArray(categories) ? categories : []
  
  // Flatten items for the table
  const allItems = cats.flatMap(cat => 
    (cat.items || []).map((item: any) => ({
      ...item,
      category_name: cat.category
    }))
  ).filter(item => 
    !search || 
    item.name.toLowerCase().includes(search.toLowerCase()) || 
    item.category_name.toLowerCase().includes(search.toLowerCase())
  )

  const exportCSV = () => {
    const rows = [
      ['Material', 'Category', 'Unit', 'Customer Rate (₹)', 'Partner Rate (₹)', 'Status', 'Last Updated'],
      ...allItems.map(i => [
        i.name,
        i.category_name,
        i.price_type,
        i.user_price,
        i.partner_price,
        i.is_active ? 'Active' : 'Inactive',
        new Date(i.last_updated || new Date()).toISOString()
      ])
    ]
    const csv = rows.map(r => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `pricing-rates-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="p-6 space-y-6 max-w-full bg-gray-50 min-h-screen">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
           <Link href="/" className="hover:text-green-600">Dashboard</Link>
           <span>›</span>
           <span className="font-medium text-gray-900">Pricing</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Pricing Management</h1>
        <p className="text-gray-500 text-sm mt-1">Configure customer and partner rates</p>
      </div>

      {/* Segment Control / Tabs */}
      <div className="inline-flex bg-gray-100 p-1 rounded-lg border">
        <button
          onClick={() => setActiveTab('customer')}
          className={`px-6 py-2.5 text-sm font-semibold rounded-md transition-colors ${
            activeTab === 'customer' 
              ? 'bg-white text-gray-900 shadow-sm' 
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Customer Pricing
        </button>
        <button
          onClick={() => setActiveTab('partner')}
          className={`px-6 py-2.5 text-sm font-semibold rounded-md transition-colors ${
            activeTab === 'partner' 
              ? 'bg-white text-gray-900 shadow-sm' 
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Partner Pricing
        </button>
      </div>

      {/* Main Content Card */}
      <Card className="border-0 shadow-sm rounded-xl overflow-hidden">
        <div className="p-6 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-green-50 rounded-lg">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                {activeTab === 'customer' ? 'Customer Rates' : 'Partner Rates'}
              </h2>
              <p className="text-sm text-gray-500 mt-0.5">
                {activeTab === 'customer' 
                  ? 'Global rates applicable to all customers' 
                  : 'Platform payout rates for registered partners'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search materials..." 
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full sm:w-64 pl-9 pr-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition-shadow"
              />
            </div>
            <Button variant="outline" className="bg-white" onClick={exportCSV}>
              <Download className="h-4 w-4 mr-2" /> Export CSV
            </Button>
            <Button className="bg-green-600 hover:bg-green-700 text-white" onClick={() => alert('Add Item feature coming soon to Admin UI. Please use Django Admin for now.')}>
              <Plus className="h-4 w-4 mr-2" /> Add New Item
            </Button>
          </div>
        </div>

        <CardContent className="p-0 bg-white">
          {isLoading ? (
            <div className="flex items-center justify-center h-64 text-gray-500">
              <RefreshCw className="animate-spin h-6 w-6 mr-3" /> Loading rates...
            </div>
          ) : error ? (
            <div className="p-12 text-center">
              <AlertCircle className="h-10 w-10 text-red-500 mx-auto mb-3" />
              <p className="text-red-600 font-medium">Failed to load pricing.</p>
              <Button variant="outline" className="mt-4" onClick={() => refetch()}>Retry</Button>
            </div>
          ) : allItems.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              <p>No materials found matching your criteria.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-white border-b text-gray-500">
                  <tr>
                    <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Material</th>
                    <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Unit</th>
                    <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Rate (₹)</th>
                    <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Last Updated</th>
                    <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {allItems.map((item: any) => {
                    const price = activeTab === 'customer' ? item.user_price : item.partner_price
                    const isEditing = editingId === item.id

                    return (
                      <tr key={item.id} className="hover:bg-gray-50/50 transition-colors group">
                        <td className="px-6 py-4">
                          <p className="font-bold text-gray-900">{item.name}</p>
                          <p className="text-xs text-gray-500">{item.category_name}</p>
                        </td>
                        <td className="px-6 py-4 text-gray-600 font-medium">{item.price_type}</td>
                        <td className="px-6 py-4">
                          {isEditing ? (
                            <div className="flex items-center gap-2">
                              <span className="text-gray-500">₹</span>
                              <Input
                                type="number"
                                value={editValue}
                                onChange={(e) => setEditValue(e.target.value)}
                                className="w-24 h-8 text-sm"
                                autoFocus
                              />
                              <Button size="icon" variant="ghost" className="h-8 w-8 text-green-600 hover:text-green-700 hover:bg-green-50" onClick={() => saveEdit(item.id)}>
                                <Save className="h-4 w-4" />
                              </Button>
                              <Button size="icon" variant="ghost" className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-50" onClick={cancelEdit}>
                                <X className="h-4 w-4" />
                              </Button>
                            </div>
                          ) : (
                            <div className="flex items-center gap-2 font-bold text-gray-900">
                              {item.price_type === 'range' 
                                ? `₹${activeTab === 'customer' ? item.user_price_min : item.partner_price_min} - ₹${activeTab === 'customer' ? item.user_price_max : item.partner_price_max}`
                                : `₹${price}`
                              }
                              <button 
                                onClick={() => startEdit(item)}
                                className="p-1.5 text-gray-400 hover:text-green-600 rounded-md hover:bg-green-50 transition-colors opacity-0 group-hover:opacity-100"
                              >
                                <Edit className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <Switch 
                              checked={item.is_active} 
                              onCheckedChange={() => toggleStatus(item.id, item.is_active)}
                              disabled={updateMutation.isPending}
                              className="data-[state=checked]:bg-green-500"
                            />
                            <span className={`text-xs font-semibold ${item.is_active ? 'text-green-700' : 'text-gray-500'}`}>
                              {item.is_active ? 'Active' : 'Inactive'}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-500 text-xs">
                          {item.last_updated ? new Date(item.last_updated).toLocaleString('en-US', { month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit'}) : 'May 04, 11:20'}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <button className="text-gray-400 hover:text-gray-700 p-1.5 rounded-md hover:bg-gray-100 transition-colors">
                                <MoreHorizontal className="h-5 w-5" />
                              </button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-32">
                              <DropdownMenuItem className="cursor-pointer gap-2" onClick={() => startEdit(item)}>
                                <Edit className="h-4 w-4 text-gray-500" /> Edit Rate
                              </DropdownMenuItem>
                              <DropdownMenuItem className="cursor-pointer gap-2 text-red-600 focus:text-red-600" onClick={() => toggleStatus(item.id, item.is_active)}>
                                {item.is_active ? <X className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />} 
                                {item.is_active ? 'Deactivate' : 'Activate'}
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
