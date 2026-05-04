'use client'

import React from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MoreVertical, Phone, RefreshCw, AlertCircle, Users, MapPin, Truck, Power } from 'lucide-react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { partnersAPI } from '@/lib/api'
import Link from 'next/link'

export default function LivePartnersPage() {
  const queryClient = useQueryClient()

  // Get all partners and filter live ones
  const { data: rawData, isLoading, error, refetch } = useQuery({
    queryKey: ['partners'],
    queryFn: () => partnersAPI.getPartners(),
    refetchInterval: 5000,
  })

  const toggleMutation = useMutation({
    mutationFn: (id: number) => partnersAPI.togglePartner(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['partners'] })
      alert('✅ Partner status toggled successfully!')
    },
    onError: (err: any) => {
      alert(`❌ Failed: ${err?.response?.data?.error || 'Status update failed'}`)
    }
  })

  const allPartners = Array.isArray(rawData) ? rawData : []
  // Only show approved partners in this dashboard
  const partners = allPartners.filter((p: any) => p.status === 'approved')
  const onlineCount = partners.filter((p: any) => p.is_available).length
  const offlineCount = partners.length - onlineCount

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-6 rounded-lg border shadow-sm">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">Live Partners Matrix</h2>
          <p className="text-muted-foreground mt-1">
            Status of approved delivery partners · {onlineCount} online
          </p>
        </div>
        <div className="flex space-x-2">
           <Link href="/"><Button variant="outline">← Dashboard</Button></Link>
           <Button variant="outline" onClick={() => refetch()} className="gap-2">
             <RefreshCw className="h-4 w-4" /> Refresh
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="border-0 shadow-sm transition-all hover:bg-green-50/50">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-green-100">
              <Users className="h-5 w-5 text-green-700" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{onlineCount}</p>
              <p className="text-sm font-medium text-gray-500">Live & Available</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-gray-100">
              <Users className="h-5 w-5 text-gray-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{offlineCount}</p>
              <p className="text-sm font-medium text-gray-500">Offline</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center p-12 text-gray-500">
          <RefreshCw className="animate-spin h-6 w-6 mr-3" /> Loading partners...
        </div>
      ) : error ? (
        <div className="flex items-center gap-3 p-6 bg-red-50 rounded-xl text-red-600">
          <AlertCircle className="h-5 w-5" />
          <span>Failed to load partners.</span>
        </div>
      ) : partners.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 text-gray-400 bg-white rounded-xl border border-dashed">
          <Users className="h-12 w-12 mb-4 opacity-40" />
          <p className="text-lg font-medium">No approved partners found</p>
        </div>
      ) : (
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-5 py-3.5 font-semibold text-gray-700">Partner</th>
                    <th className="px-5 py-3.5 font-semibold text-gray-700">Contact</th>
                    <th className="px-5 py-3.5 font-semibold text-gray-700">Area</th>
                    <th className="px-5 py-3.5 font-semibold text-gray-700">Vehicle</th>
                    <th className="px-5 py-3.5 font-semibold text-gray-700">Live Status</th>
                    <th className="px-5 py-3.5 font-semibold text-gray-700 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {partners.map((partner: any) => (
                    <tr key={partner.id} className="hover:bg-gray-50">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 bg-kabadi-100 rounded-full flex items-center justify-center text-kabadi-700 font-bold">
                            {partner.name?.charAt(0)?.toUpperCase()}
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900">{partner.name}</div>
                            <div className="text-xs text-gray-400">ID: #{partner.id}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2 text-gray-700">
                          <Phone className="h-3.5 w-3.5 text-gray-400" /> {partner.phone}
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2 max-w-[150px]">
                          <MapPin className="h-3.5 w-3.5 text-gray-400 flex-shrink-0" />
                          <span className="text-gray-700 truncate">{partner.city || partner.address || '—'}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        {partner.vehicle ? (
                          <div className="flex items-center gap-2">
                            <Truck className="h-3.5 w-3.5 text-gray-400" />
                            <div className="text-gray-700">{partner.vehicle.vehicle_number || partner.vehicle_number || 'Registered'}</div>
                          </div>
                        ) : <span className="text-gray-400 text-xs">—</span>}
                      </td>
                      <td className="px-5 py-3.5">
                        {partner.is_available ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-200">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> Online
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-50 text-gray-600 border border-gray-200">
                            <span className="w-1.5 h-1.5 bg-gray-400 rounded-full" /> Offline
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
                            <DropdownMenuItem 
                              onClick={() => {
                                if (confirm(`Force ${partner.is_available ? 'offline' : 'online'} for this partner?`)) {
                                  toggleMutation.mutate(partner.id)
                                }
                              }}
                              className={partner.is_available ? 'text-gray-600' : 'text-green-600'}
                            >
                              <Power className="h-4 w-4 mr-2" />
                              {partner.is_available ? 'Force Offline' : 'Set Available'}
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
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
