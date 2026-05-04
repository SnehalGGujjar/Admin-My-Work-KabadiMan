'use client'

import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { MoreVertical, MapPin, Phone, Package, RefreshCw, AlertCircle } from 'lucide-react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { ordersAPI, partnersAPI } from '@/lib/api'
import Link from 'next/link'

const STATUS_CONFIG: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline'; color: string }> = {
  pending:          { label: 'New',             variant: 'outline',     color: '#f97316' },
  assigned:         { label: 'Assigned',        variant: 'secondary',   color: '#3b82f6' },
  on_the_way:       { label: 'On The Way',      variant: 'secondary',   color: '#06b6d4' },
  arrived:          { label: 'Arrived',         variant: 'default',     color: '#16a34a' },
  collecting:       { label: 'Collecting',      variant: 'default',     color: '#16a34a' },
  invoice_submitted:{ label: 'Invoice Pending', variant: 'outline',     color: '#f59e0b' },
  completed:        { label: 'Completed',       variant: 'default',     color: '#16a34a' },
  cancelled:        { label: 'Cancelled',       variant: 'destructive', color: '#ef4444' },
}

export default function NewOrdersPage() {
  const queryClient = useQueryClient()
  const [selectedPartner, setSelectedPartner] = useState<{[key: number]: string}>({})

  const { data: ordersData, isLoading, error, refetch } = useQuery({
    queryKey: ['new-orders-today'],
    queryFn: () => ordersAPI.getOrders({ status: 'pending' }),
    refetchInterval: 5000,
  })

  const { data: partnersData } = useQuery({
    queryKey: ['partners-list'],
    queryFn: () => partnersAPI.getPartners(),
  })

  const assignMutation = useMutation({
    mutationFn: ({ orderId, partnerId }: { orderId: number; partnerId: number }) =>
      ordersAPI.assignPartner(orderId, partnerId),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['new-orders-today'] })
      queryClient.invalidateQueries({ queryKey: ['orders'] })
      alert(`✅ ${data.message || 'Partner assigned successfully!'}`)
      setSelectedPartner(prev => ({ ...prev, [variables.orderId]: '' }))
    },
    onError: (err: any) => {
      alert(`❌ Failed: ${err?.response?.data?.error || 'Assignment failed'}`)
    }
  })

  const cancelMutation = useMutation({
    mutationFn: (orderId: number) => ordersAPI.cancelOrder(orderId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['new-orders-today'] })
      queryClient.invalidateQueries({ queryKey: ['orders'] })
      alert('✅ Order cancelled successfully!')
    },
    onError: (err: any) => {
      alert(`❌ Failed: ${err?.response?.data?.error || 'Cancellation failed'}`)
    }
  })

  const orders: any[] = ordersData?.results || ordersData || []
  const partners: any[] = partnersData?.results || partnersData || []
  // Show all partners (approved or available) in the assign dropdown
  const availablePartners = partners.filter((p: any) => p.is_available || p.status === 'approved')

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">New / Pending Orders</h2>
          <p className="text-muted-foreground">Unassigned pickup requests · {orders.length} orders</p>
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
          <RefreshCw className="animate-spin h-6 w-6 mr-3" /> Loading orders...
        </div>
      ) : error ? (
        <div className="flex items-center gap-3 p-6 bg-red-50 rounded-xl text-red-600">
          <AlertCircle className="h-5 w-5" />
          <span>Failed to load orders. Is the backend running?</span>
        </div>
      ) : orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 text-gray-400 bg-white rounded-xl border border-dashed">
          <Package className="h-12 w-12 mb-4 opacity-40" />
          <p className="text-lg font-medium">No pending orders</p>
          <p className="text-sm mt-1">New pickup requests will appear here</p>
        </div>
      ) : (
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-5 py-3.5 font-semibold text-gray-700">Order ID</th>
                    <th className="px-5 py-3.5 font-semibold text-gray-700">Created</th>
                    <th className="px-5 py-3.5 font-semibold text-gray-700">Customer</th>
                    <th className="px-5 py-3.5 font-semibold text-gray-700">Address</th>
                    <th className="px-5 py-3.5 font-semibold text-gray-700">Pickup Slot</th>
                    <th className="px-5 py-3.5 font-semibold text-gray-700">Items</th>
                    <th className="px-5 py-3.5 font-semibold text-gray-700">Status</th>
                    <th className="px-5 py-3.5 font-semibold text-gray-700">Assign Partner</th>
                    <th className="px-5 py-3.5 text-right font-semibold text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {orders.map((order: any) => {
                    const cfg = STATUS_CONFIG[order.status] || { label: order.status, variant: 'outline' as const, color: '#888' }
                    return (
                      <tr key={order.order_id} className="hover:bg-gray-50">
                        <td className="px-5 py-3.5 font-mono font-bold text-gray-700">#{order.order_id}</td>
                        <td className="px-5 py-3.5 text-gray-500 text-xs">
                          {order.created_at
                            ? new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
                            : '—'}
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="font-medium text-gray-900">{order.customer_name || '—'}</div>
                          <div className="text-xs text-gray-500 flex items-center mt-0.5">
                            <Phone className="h-3 w-3 mr-1"/>
                            {order.phone || '—'}
                          </div>
                        </td>
                        <td className="px-5 py-3.5 max-w-[180px]">
                          <div className="flex items-start gap-1">
                            <MapPin className="h-4 w-4 mt-0.5 text-gray-400 flex-shrink-0"/>
                            <span className="text-gray-700 text-xs line-clamp-2">{order.address_text || '—'}</span>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 text-xs text-kabadi-700 font-medium">
                          {order.pickup_date ? `${order.pickup_date}` : '—'}
                          {order.time_slot ? ` · ${order.time_slot}` : ''}
                        </td>
                        <td className="px-5 py-3.5 text-xs text-gray-600">
                          {order.scrap_types?.join(', ') || order.description || 'Mixed'}
                        </td>
                        <td className="px-5 py-3.5">
                          <Badge variant={cfg.variant} style={{ color: cfg.color, borderColor: cfg.color + '40', backgroundColor: cfg.color + '12' }}>
                            {cfg.label}
                          </Badge>
                        </td>
                        <td className="px-5 py-3.5 min-w-[180px]">
                          {order.status === 'pending' ? (
                            <select
                              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-kabadi-500"
                              value={selectedPartner[order.order_id] || ''}
                              onChange={(e) => {
                                setSelectedPartner(prev => ({ ...prev, [order.order_id]: e.target.value }))
                                if (e.target.value) {
                                  if (confirm('Assign this order to the selected partner?')) {
                                    assignMutation.mutate({ orderId: order.order_id, partnerId: parseInt(e.target.value) })
                                  }
                                }
                              }}
                              disabled={assignMutation.isPending}
                            >
                              <option value="">Select Partner...</option>
                              {availablePartners.map((p: any) => (
                                <option key={p.id} value={p.id}>{p.name} ({p.phone})</option>
                              ))}
                            </select>
                          ) : (
                            <span className="text-xs text-gray-400">
                              {order.partner_name ? `→ ${order.partner_name}` : '—'}
                            </span>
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
                              <DropdownMenuItem asChild>
                                <Link href={`/orders`}>View All Orders</Link>
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                className="text-red-600"
                                onClick={() => {
                                  if (confirm('Cancel this order?')) {
                                    cancelMutation.mutate(order.order_id)
                                  }
                                }}
                                disabled={cancelMutation.isPending}
                              >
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
