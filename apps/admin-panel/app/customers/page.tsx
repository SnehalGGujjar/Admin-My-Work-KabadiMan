'use client'

import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { usersAPI } from '@/lib/api'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { RefreshCw, AlertCircle, UserRound, Search, Phone, Package } from 'lucide-react'

export default function CustomersPage() {
  const [search, setSearch] = useState('')
  const [cityFilter, setCityFilter] = useState('All Cities')

  const { data: rawCustomers, isLoading, error, refetch } = useQuery({
    queryKey: ['admin-customers'],
    queryFn: () => usersAPI.getUsers(),
    refetchInterval: 30000,
  })

  const customers: any[] = Array.isArray(rawCustomers) ? rawCustomers : []

  const filtered = customers.filter(
    (c) => {
      const matchesSearch = !search || c.name?.toLowerCase().includes(search.toLowerCase()) || c.phone?.includes(search)
      const matchesCity = cityFilter === 'All Cities' || c.city?.toLowerCase() === cityFilter.toLowerCase() || c.address?.toLowerCase().includes(cityFilter.toLowerCase())
      return matchesSearch && matchesCity
    }
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center bg-white p-6 rounded-lg border shadow-sm">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Customers</h2>
          <p className="text-sm text-gray-500 mt-1">
            All registered customers · {customers.length} total
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => refetch()} className="gap-2">
          <RefreshCw className="h-4 w-4" /> Refresh
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative max-w-xs flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search name or phone…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <select 
          className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm bg-white"
          value={cityFilter}
          onChange={(e) => setCityFilter(e.target.value)}
        >
          <option value="All Cities">All Cities</option>
          <option value="Belgaum">Belgaum</option>
          <option value="Kolhapur">Kolhapur</option>
          <option value="Hubli">Hubli</option>
          <option value="Dharwad">Dharwad</option>
          <option value="Bangalore">Bangalore</option>
        </select>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center h-48 text-gray-500">
          <RefreshCw className="animate-spin h-6 w-6 mr-3" /> Loading customers…
        </div>
      ) : error ? (
        <div className="flex items-center gap-3 p-6 bg-red-50 rounded-xl text-red-600">
          <AlertCircle className="h-5 w-5" />
          <span>Failed to load customers. Is the backend running?</span>
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-48 text-gray-400 bg-white rounded-xl border border-dashed">
          <UserRound className="h-10 w-10 mb-3 opacity-30" />
          <p>No customers found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((customer) => (
            <Card key={customer.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">
                    {customer.name?.charAt(0)?.toUpperCase() || 'C'}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{customer.name || 'Unknown'}</p>
                    <p className="text-xs text-gray-400 font-mono">#{customer.id}</p>
                  </div>
                </div>
                <div className="space-y-1.5 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 text-gray-400" />
                    {customer.phone}
                  </div>
                  <div className="flex items-center gap-2">
                    <Package className="h-3.5 w-3.5 text-gray-400" />
                    {customer.total_orders ?? 0} orders
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
