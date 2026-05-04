'use client'

import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { MoreVertical, MapPin, Truck, Phone, RefreshCw, AlertCircle, Package, CalendarClock } from 'lucide-react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { ordersAPI, partnersAPI } from '@/lib/api'
import Link from 'next/link'

const STATUS_CONFIG: Record<string, { label: string; color: string }> = {
  pending:          { label: 'Pending',         color: '#f97316' },
  assigned:         { label: 'Assigned',        color: '#3b82f6' },
  on_the_way:       { label: 'On The Way',      color: '#06b6d4' },
  arrived:          { label: 'Arrived',         color: '#16a34a' },
  collecting:       { label: 'Collecting',      color: '#8b5cf6' },
  invoice_submitted:{ label: 'Invoice Pending', color: '#f59e0b' },
  completed:        { label: 'Completed',       color: '#16a34a' },
  cancelled:        { label: 'Cancelled',       color: '#ef4444' },
}

export default function ScheduledOrdersPage() {
  const queryClient = useQueryClient()
  const [selectedPartner, setSelectedPartner] = useState<{[key: number]: string}>({})

  // Scheduled = orders that have a pickup_date set (fetch all pending + assigned)
  const { data: ordersData, isLoading, error, refetch } = useQuery({
    queryKey: ['scheduled-orders'],
    queryFn: () => ordersAPI.getOrders(),
    refetchInterval: 10000,
  })

  const { data: partnersData } = useQuery({
    queryKey: ['partners-list'],
    queryFn: () => partnersAPI.getPartners(),
  })

  const assignMutation = useMutation({
    mutationFn: ({ orderId, partnerId }: { orderId: number; partnerId: number }) =>
      ordersAPI.assignPartner(orderId, partnerId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['scheduled-orders'] })
      alert('✅ Partner assigned!')
    },
    onError: (err: any) => alert(`❌ ${err?.response?.data?.error || 'Failed'}`),
  })

  const cancelMutation = useMutation({
    mutationFn: (orderId: number) => ordersAPI.cancelOrder(orderId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['scheduled-orders'] })
      alert('✅ Order cancelled!')
    },
    onError: (err: any) => alert(`❌ ${err?.response?.data?.error || 'Failed'}`),
  })

  const allOrders: any[] = ordersData?.results || ordersData || []
  // Scheduled = has pickup_date and is still pending or assigned
  const orders = allOrders.filter((o: any) =>
    o.pickup_date && ['pending', 'assigned'].includes(o.status)
  )
  const partners: any[] = partnersData?.results || partnersData || []
  const availablePartners = partners.filter((p: any) => p.is_available || p.status === 'approved')

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">Scheduled Orders</h2>
          <p className="text-muted-foreground">Orders with a future pickup date · {orders.length} orders</p>
        </div>
        <div className="flex space-x-2">
          <Link href="/"><Button variant="outline">← Dashboard</Button></Link>
          <Button variant="outline" onClick={() => refetch()} className="gap-2">
            <RefreshCw className="h-4 w-4" /> Refresh
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center h-40 text-gray-500">
          <RefreshCw className="animate-spin h-6 w-6 mr-3" /> Loading...
        </div>
      ) : error ? (
        <div className="flex items-center gap-3 p-6 bg-red-50 rounded-xl text-red-600">
          <AlertCircle className="h-5 w-5" /><span>Failed to load orders. Is the backend running?</span>
        </div>
      ) : orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 text-gray-400 bg-white rounded-xl border border-dashed">
          <CalendarClock className="h-12 w-12 mb-4 opacity-40" />
          <p className="text-lg font-medium">No scheduled orders</p>
          <p className="text-sm mt-1">Orders with a future pickup date will appear here</p>
        </div>
      ) : (
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-5 py-3.5 font-semibold text-gray-700">Order ID</th>
                    <th className="px-5 py-3.5 font-semibold text-gray-700">Customer</th>
                    <th className="px-5 py-3.5 font-semibold text-gray-700">Address</th>
                    <th className="px-5 py-3.5 font-semibold text-gray-700">Pickup Date</th>
                    <th className="px-5 py-3.5 font-semibold text-gray-700">Items</th>
                    <th className="px-5 py-3.5 font-semibold text-gray-700">Partner</th>
                    <th className="px-5 py-3.5 font-semibold text-gray-700">Status</th>
                    <th className="px-5 py-3.5 font-semibold text-gray-700">Assign</th>
                    <th className="px-5 py-3.5 text-right font-semibold text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {orders.map((order: any) => {
                    const cfg = STATUS_CONFIG[order.status] || { label: order.status, color: '#888' }
                    return (
                      <tr key={order.order_id} className="hover:bg-gray-50">
                        <td className="px-5 py-3.5 font-mono font-bold text-gray-700">#{order.order_id}</td>
                        <td className="px-5 py-3.5">
                          <div className="font-medium text-gray-900">{order.customer_name || '—'}</div>
                          <div className="text-xs text-gray-500 flex items-center gap-1">
                            <Phone className="h-3 w-3"/>{order.phone || '—'}
                          </div>
                        </td>
                        <td className="px-5 py-3.5 max-w-[150px]">
                          <div className="flex items-start gap-1">
                            <MapPin className="h-4 w-4 mt-0.5 text-gray-400 flex-shrink-0"/>
                            <span className="text-xs text-gray-600 line-clamp-2">{order.address_text || '—'}</span>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 font-medium text-kabadi-700">
                          <div>{order.pickup_date}</div>
                          {order.time_slot && <div className="text-xs text-gray-500">{order.time_slot}</div>}
                        </td>
                        <td className="px-5 py-3.5 text-xs text-gray-600">
                          {order.scrap_types?.join(', ') || 'Mixed'}
                        </td>
                        <td className="px-5 py-3.5">
                          {order.partner_name ? (
                            <div className="flex items-center gap-1 text-kabadi-700 font-medium">
                              <Truck className="h-3.5 w-3.5"/>{order.partner_name}
                            </div>
                          ) : <span className="text-gray-400 text-xs">Unassigned</span>}
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="px-2 py-0.5 rounded-full text-xs font-semibold border"
                            style={{ color: cfg.color, borderColor: cfg.color + '40', backgroundColor: cfg.color + '15' }}>
                            {cfg.label}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 min-w-[170px]">
                          {order.status === 'pending' && (
                            <select
                              className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-kabadi-500"
                              value={selectedPartner[order.order_id] || ''}
                              onChange={(e) => {
                                setSelectedPartner(prev => ({ ...prev, [order.order_id]: e.target.value }))
                                if (e.target.value && confirm('Assign to this partner?')) {
                                  assignMutation.mutate({ orderId: order.order_id, partnerId: parseInt(e.target.value) })
                                }
                              }}
                              disabled={assignMutation.isPending}
                            >
                              <option value="">Select…</option>
                              {availablePartners.map((p: any) => (
                                <option key={p.id} value={p.id}>{p.name}</option>
                              ))}
                            </select>
                          )}
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" className="h-8 w-8 p-0">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem className="text-red-600" onClick={() => {
                                if (confirm('Cancel this order?')) cancelMutation.mutate(order.order_id)
                              }}>
                                Cancel Order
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
          </CardContent>
        </Card>
      )}
    </div>
  )
}
