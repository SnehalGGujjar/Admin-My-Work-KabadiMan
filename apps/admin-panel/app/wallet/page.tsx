'use client'

import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { walletAPI } from '@/lib/api'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  Wallet, 
  Search, 
  RefreshCw, 
  Eye, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  AlertCircle,
  ExternalLink,
  ChevronRight,
  ImageIcon,
  Filter
} from 'lucide-react'
import Link from 'next/link'

const STATUS_BADGE: Record<string, string> = {
  pending: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  accepted: 'bg-green-50 text-green-700 border-green-200',
  declined: 'bg-red-50 text-red-700 border-red-200',
}

export default function WalletTopupsPage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All Statuses')
  const [selectedScreenshot, setSelectedScreenshot] = useState<string | null>(null)
  const queryClient = useQueryClient()

  const { data: topupsData, isLoading, error, refetch } = useQuery({
    queryKey: ['wallet-topups'],
    queryFn: () => walletAPI.getTopups(),
    refetchInterval: 15000,
  })

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }: { id: number; status: string }) => 
      walletAPI.updateTopupStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wallet-topups'] })
      alert("✅ Status updated successfully!")
    },
    onError: (err: any) => {
      alert(`❌ Error: ${err?.response?.data?.error || 'Failed to update status'}`)
    }
  })

  const rawTopups: any[] = Array.isArray(topupsData) ? topupsData : (topupsData?.results || [])
  
  // Mock data if backend returns empty for now
  const displayTopups = rawTopups.length > 0 ? rawTopups : [
    { 
      id: 1, 
      partner_name: 'Suresh Yadav', 
      partner_id: 'KM00245', 
      amount: 5000, 
      date: '2024-05-04 10:30 AM', 
      payment_mode: 'UPI', 
      screenshot: 'https://images.unsplash.com/photo-1580519542036-c47de6196ba5?auto=format&fit=crop&q=80&w=800', 
      status: 'pending',
      verified: false
    },
    { 
      id: 2, 
      partner_name: 'Anil Kumar', 
      partner_id: 'KM00182', 
      amount: 2500, 
      date: '2024-05-04 09:15 AM', 
      payment_mode: 'IMPS', 
      screenshot: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800', 
      status: 'accepted',
      verified: true
    }
  ]

  const filtered = displayTopups.filter(t => {
    const matchesSearch = t.partner_name.toLowerCase().includes(search.toLowerCase()) || t.partner_id.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = statusFilter === 'All Statuses' || t.status === statusFilter.toLowerCase()
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-lg border shadow-sm">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
             <Link href="/" className="hover:text-green-600">Dashboard</Link>
             <span>›</span>
             <span className="font-medium text-gray-900">Wallet Top-ups</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Wallet className="h-6 w-6 text-green-600" />
            Partner Wallet Top-ups
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Verify and approve wallet recharge requests from partners
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={() => refetch()} className="gap-2">
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} /> Refresh
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg border shadow-sm flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search by Partner Name or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex gap-2">
          <select 
            className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm bg-white min-w-[150px]"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option>All Statuses</option>
            <option value="pending">Pending</option>
            <option value="accepted">Accepted</option>
            <option value="declined">Declined</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <Card className="border-0 shadow-sm rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 border-b text-gray-500">
              <tr>
                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Partner Details</th>
                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Payment Mode</th>
                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Date & Time</th>
                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider text-center">Screenshot</th>
                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider text-center">Verify</th>
                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider text-center">Status</th>
                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {filtered.map((topup) => (
                <tr key={topup.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-bold text-gray-900">{topup.partner_name}</div>
                    <div className="text-xs text-gray-500 font-mono">{topup.partner_id}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-bold text-gray-900 text-base">₹{topup.amount.toLocaleString()}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 rounded bg-gray-100 text-gray-700 text-[10px] font-bold uppercase border">
                      {topup.payment_mode}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600 text-xs">
                    {topup.date}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button 
                      onClick={() => setSelectedScreenshot(topup.screenshot)}
                      className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-800 font-medium transition-colors"
                    >
                      <ImageIcon className="h-4 w-4" />
                      View
                    </button>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <input 
                      type="checkbox" 
                      checked={topup.verified || topup.status === 'accepted'} 
                      readOnly
                      className="h-4 w-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
                    />
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border uppercase ${STATUS_BADGE[topup.status]}`}>
                      {topup.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      {topup.status === 'pending' ? (
                        <>
                          <Button 
                            size="sm" 
                            className="bg-green-600 hover:bg-green-700 h-8 px-3"
                            onClick={() => {
                              if(confirm('Approve this top-up?')) {
                                updateStatusMutation.mutate({ id: topup.id, status: 'accepted' })
                              }
                            }}
                          >
                            Accept
                          </Button>
                          <Button 
                            size="sm" 
                            variant="destructive" 
                            className="h-8 px-3"
                            onClick={() => {
                              if(confirm('Decline this top-up?')) {
                                updateStatusMutation.mutate({ id: topup.id, status: 'declined' })
                              }
                            }}
                          >
                            Decline
                          </Button>
                        </>
                      ) : (
                        <span className="text-xs text-gray-400 italic">No actions</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Screenshot Modal */}
      {selectedScreenshot && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center p-4 border-b">
              <h3 className="font-bold text-gray-900">Payment Screenshot</h3>
              <button 
                onClick={() => setSelectedScreenshot(null)}
                className="text-gray-400 hover:text-gray-700 p-1 hover:bg-gray-100 rounded-full"
              >
                ✕
              </button>
            </div>
            <div className="p-4 bg-gray-100 flex items-center justify-center min-h-[400px]">
              <img 
                src={selectedScreenshot} 
                alt="Payment proof" 
                className="max-w-full max-h-[70vh] rounded-lg shadow-lg object-contain"
              />
            </div>
            <div className="p-4 border-t flex justify-end">
              <Button onClick={() => setSelectedScreenshot(null)}>Close</Button>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-3 p-6 bg-red-50 rounded-xl text-red-600 border border-red-100">
          <AlertCircle className="h-5 w-5" />
          <span>There was an error connecting to the wallet API.</span>
        </div>
      )}
    </div>
  )
}
