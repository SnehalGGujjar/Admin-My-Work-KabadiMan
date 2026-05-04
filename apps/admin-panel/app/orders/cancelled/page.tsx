'use client'

import React from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { RefreshCw, AlertCircle, XCircle, MapPin, Phone, RotateCcw } from 'lucide-react'
import { ordersAPI } from '@/lib/api'
import Link from 'next/link'

export default function CancelledOrdersPage() {
  const queryClient = useQueryClient()

  const { data: ordersData, isLoading, error, refetch } = useQuery({
    queryKey: ['cancelled-orders'],
    queryFn: () => ordersAPI.getOrders({ status: 'cancelled' }),
    refetchInterval: 10000,
  })

  const restoreMutation = useMutation({
    mutationFn: (orderId: number) =>
      ordersAPI.reassignOrder(orderId, { reset_to_pending: true }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cancelled-orders'] })
      queryClient.invalidateQueries({ queryKey: ['orders'] })
      alert('✅ Order restored to pending!')
    },
    onError: (err: any) => alert(`❌ ${err?.response?.data?.error || 'Restore failed'}`),
  })

  const orders: any[] = ordersData?.results || ordersData || []

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">Cancelled Orders</h2>
          <p className="text-muted-foreground">All cancelled pickups · {orders.length} orders</p>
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
          <AlertCircle className="h-5 w-5" /><span>Failed to load. Is the backend running?</span>
        </div>
      ) : orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 text-gray-400 bg-white rounded-xl border border-dashed">
          <XCircle className="h-12 w-12 mb-4 opacity-40" />
          <p className="text-lg font-medium">No cancelled orders</p>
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
                    <th className="px-5 py-3.5 font-semibold text-gray-700">Items</th>
                    <th className="px-5 py-3.5 font-semibold text-gray-700">Created</th>
                    <th className="px-5 py-3.5 font-semibold text-gray-700 text-right">Restore</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {orders.map((order: any) => (
                    <tr key={order.order_id} className="hover:bg-gray-50">
                      <td className="px-5 py-3.5 font-mono font-bold text-red-600">#{order.order_id}</td>
                      <td className="px-5 py-3.5">
                        <div className="font-medium text-gray-900">{order.customer_name || '—'}</div>
                        <div className="text-xs text-gray-500 flex items-center gap-1">
                          <Phone className="h-3 w-3"/>{order.phone || '—'}
                        </div>
                      </td>
                      <td className="px-5 py-3.5 max-w-[160px]">
                        <div className="flex items-start gap-1">
                          <MapPin className="h-4 w-4 mt-0.5 text-gray-400 flex-shrink-0"/>
                          <span className="text-xs text-gray-600 line-clamp-2">{order.address_text || '—'}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-xs text-gray-600">
                        {order.scrap_types?.join(', ') || 'Mixed'}
                      </td>
                      <td className="px-5 py-3.5 text-xs text-gray-500">
                        {order.created_at ? new Date(order.created_at).toLocaleDateString('en-IN') : '—'}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-7 text-xs gap-1 text-green-600 border-green-200"
                          onClick={() => {
                            if (confirm('Restore this order back to pending?')) {
                              restoreMutation.mutate(order.order_id)
                            }
                          }}
                          disabled={restoreMutation.isPending}
                        >
                          <RotateCcw className="h-3 w-3" /> Restore
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
