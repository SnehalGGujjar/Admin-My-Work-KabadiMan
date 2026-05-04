'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { 
  Settings, Shield, Bell, Database, Globe, Save, ExternalLink,
  CheckCircle2, RefreshCw
} from 'lucide-react'

export default function SettingsPage() {
  const [saved, setSaved] = useState(false)
  const [apiUrl, setApiUrl] = useState(
    process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1/admin'
  )
  const [djangoUrl, setDjangoUrl] = useState(
    process.env.NEXT_PUBLIC_DJANGO_ADMIN_URL || 'http://localhost:8000/admin'
  )
  const [pollInterval, setPollInterval] = useState('10')

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Header */}
      <div className="flex justify-between items-center bg-white p-6 rounded-lg border shadow-sm">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Settings className="h-6 w-6 text-kabadi-600" />
            Settings
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Admin panel configuration and preferences
          </p>
        </div>
        <Button
          className="bg-kabadi-600 hover:bg-kabadi-700 gap-2"
          onClick={handleSave}
        >
          {saved ? (
            <><CheckCircle2 className="h-4 w-4" /> Saved!</>
          ) : (
            <><Save className="h-4 w-4" /> Save Changes</>
          )}
        </Button>
      </div>

      {/* API Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Globe className="h-4 w-4 text-kabadi-600" />
            API Configuration
          </CardTitle>
          <CardDescription>
            Backend connection settings (set via environment variables)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Backend API URL
              <span className="ml-2 text-xs text-gray-400">(NEXT_PUBLIC_API_URL)</span>
            </label>
            <Input
              value={apiUrl}
              onChange={(e) => setApiUrl(e.target.value)}
              placeholder="http://localhost:8000/api/v1/admin"
            />
            <p className="text-xs text-gray-400 mt-1">
              The Django REST API base URL for admin endpoints.
            </p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Django Admin URL
              <span className="ml-2 text-xs text-gray-400">(NEXT_PUBLIC_DJANGO_ADMIN_URL)</span>
            </label>
            <div className="flex gap-2">
              <Input
                value={djangoUrl}
                onChange={(e) => setDjangoUrl(e.target.value)}
                placeholder="http://localhost:8000/admin"
              />
              <Button
                variant="outline"
                size="sm"
                className="shrink-0"
                onClick={() => window.open(djangoUrl, '_blank')}
              >
                <ExternalLink className="h-4 w-4 mr-1" />
                Open
              </Button>
            </div>
            <p className="text-xs text-gray-400 mt-1">
              Used for the "Django Admin" sidebar link.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Data Refresh */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <RefreshCw className="h-4 w-4 text-kabadi-600" />
            Data Refresh Settings
          </CardTitle>
          <CardDescription>
            Configure how often live data is polled from the backend
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Dashboard Poll Interval (seconds)
            </label>
            <div className="flex gap-2 items-center">
              <Input
                type="number"
                min={5}
                max={300}
                value={pollInterval}
                onChange={(e) => setPollInterval(e.target.value)}
                className="w-32"
              />
              <span className="text-sm text-gray-500">seconds</span>
            </div>
            <p className="text-xs text-gray-400 mt-1">
              How frequently dashboard KPIs and orders auto-refresh. Min: 5s.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            {[
              { label: 'Orders', interval: '5s' },
              { label: 'KPI Stats', interval: '10s' },
              { label: 'Partners', interval: '15s' },
              { label: 'Invoices', interval: '10s' },
            ].map(({ label, interval }) => (
              <div key={label} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700 font-medium">{label}</span>
                <span className="text-xs bg-kabadi-50 text-kabadi-700 px-2 py-0.5 rounded font-semibold border border-kabadi-100">
                  Every {interval}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Security */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Shield className="h-4 w-4 text-kabadi-600" />
            Security
          </CardTitle>
          <CardDescription>
            Authentication and session settings
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="text-sm font-medium text-gray-900">JWT Authentication</p>
              <p className="text-xs text-gray-500">Bearer token stored in localStorage</p>
            </div>
            <span className="text-xs bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded font-semibold">Active</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="text-sm font-medium text-gray-900">Staff Access Required</p>
              <p className="text-xs text-gray-500">Only Django staff/superusers can log in</p>
            </div>
            <span className="text-xs bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded font-semibold">Enforced</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="text-sm font-medium text-gray-900">Auto-logout on 401</p>
              <p className="text-xs text-gray-500">Expired tokens redirect to login automatically</p>
            </div>
            <span className="text-xs bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded font-semibold">Enabled</span>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Bell className="h-4 w-4 text-kabadi-600" />
            Notification Preferences
          </CardTitle>
          <CardDescription>
            System event alerts and log settings
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            { label: 'New order placed', desc: 'Alert when a user creates a new order', enabled: true },
            { label: 'Invoice submitted', desc: 'Alert when a partner submits an invoice', enabled: true },
            { label: 'Partner registered', desc: 'Alert when a new partner signs up', enabled: false },
          ].map(({ label, desc, enabled }) => (
            <div key={label} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm font-medium text-gray-900">{label}</p>
                <p className="text-xs text-gray-500">{desc}</p>
              </div>
              <span className={`text-xs border px-2 py-0.5 rounded font-semibold ${
                enabled
                  ? 'bg-green-50 text-green-700 border-green-200'
                  : 'bg-gray-50 text-gray-500 border-gray-200'
              }`}>
                {enabled ? 'On' : 'Off'}
              </span>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* System Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Database className="h-4 w-4 text-kabadi-600" />
            System
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3 text-sm">
            {[
              { label: 'Admin Panel Version', value: 'v1.0.0' },
              { label: 'Framework', value: 'Next.js 14' },
              { label: 'API Version', value: 'v1 (Django REST)' },
              { label: 'Auth', value: 'SimpleJWT' },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between p-2 border-b border-gray-100">
                <span className="text-gray-500">{label}</span>
                <span className="font-medium text-gray-800">{value}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
