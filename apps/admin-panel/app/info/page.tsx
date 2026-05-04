'use client'

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Info, ExternalLink, Github, Globe, Shield, Smartphone, Server,
  Package, Users, FileText, TrendingUp
} from 'lucide-react'

const DJANGO_ADMIN_URL = process.env.NEXT_PUBLIC_DJANGO_ADMIN_URL || 'http://localhost:8000/admin'
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1/admin'

export default function InfoPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="bg-white p-6 rounded-lg border shadow-sm">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Info className="h-6 w-6 text-kabadi-600" />
          System Information
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Kabadi Man — Scrap Pickup Ecosystem
        </p>
      </div>

      {/* Platform Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Platform Overview</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              icon: Globe,
              color: 'text-kabadi-600',
              bg: 'bg-kabadi-50',
              title: 'Admin Panel',
              desc: 'Next.js 14 · This Dashboard',
              sub: 'Real-time order, partner & invoice management',
            },
            {
              icon: Smartphone,
              color: 'text-blue-600',
              bg: 'bg-blue-50',
              title: 'User App',
              desc: 'React Native · Expo',
              sub: 'Customer-facing scrap pickup request app',
            },
            {
              icon: Package,
              color: 'text-orange-600',
              bg: 'bg-orange-50',
              title: 'Partner App',
              desc: 'React Native · Expo',
              sub: 'Kabadiwala collection & invoicing app',
            },
            {
              icon: Server,
              color: 'text-green-600',
              bg: 'bg-green-50',
              title: 'Backend API',
              desc: 'Django + DRF · SQLite',
              sub: 'REST API with JWT auth and real-time sync',
            },
          ].map(({ icon: Icon, color, bg, title, desc, sub }) => (
            <div key={title} className="flex gap-4 p-4 bg-gray-50 rounded-xl border">
              <div className={`p-3 rounded-xl ${bg} h-fit`}>
                <Icon className={`h-5 w-5 ${color}`} />
              </div>
              <div>
                <p className="font-bold text-gray-900">{title}</p>
                <p className="text-sm text-kabadi-700 font-medium">{desc}</p>
                <p className="text-xs text-gray-500 mt-0.5">{sub}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Admin Panel Features */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Admin Panel Features</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { icon: Package, label: 'Order Management', desc: 'View, assign, cancel, or restore orders across all statuses' },
              { icon: Users, label: 'Partner Management', desc: 'Approve/reject partners, toggle availability, view profiles' },
              { icon: FileText, label: 'Invoice Approval', desc: 'Review and approve partner-submitted invoices to complete orders' },
              { icon: TrendingUp, label: 'KPI Dashboard', desc: 'Business metrics — revenue, GMV, order rates, and partner performance' },
              { icon: Shield, label: 'Pricing Control', desc: 'Set and update per-kg scrap prices for all material categories' },
              { icon: Info, label: 'Notifications', desc: 'System logs and broadcast alerts from the entire ecosystem' },
            ].map(({ icon: Icon, label, desc }) => (
              <div key={label} className="flex gap-3 p-3 rounded-lg border border-gray-100 hover:bg-gray-50">
                <Icon className="h-5 w-5 text-kabadi-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-gray-900">{label}</p>
                  <p className="text-xs text-gray-500">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* API Endpoints */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">API Connection</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="text-sm font-medium text-gray-900">Admin REST API</p>
              <p className="text-xs font-mono text-gray-500">{API_URL}</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.open(API_URL.replace('/api/v1/admin', ''), '_blank')}
            >
              <ExternalLink className="h-3.5 w-3.5 mr-1" />
              Open
            </Button>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="text-sm font-medium text-gray-900">Django Admin Panel</p>
              <p className="text-xs font-mono text-gray-500">{DJANGO_ADMIN_URL}</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.open(DJANGO_ADMIN_URL, '_blank')}
            >
              <ExternalLink className="h-3.5 w-3.5 mr-1" />
              Open
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Version Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Version Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { label: 'Admin Panel', value: 'v1.0.0' },
              { label: 'Next.js', value: '14.x' },
              { label: 'React', value: '18.x' },
              { label: 'Django', value: '4.x' },
              { label: 'DRF', value: '3.15.x' },
              { label: 'API Version', value: 'v1' },
            ].map(({ label, value }) => (
              <div key={label} className="p-3 bg-gray-50 rounded-lg text-center border">
                <p className="text-xs text-gray-500 mb-1">{label}</p>
                <p className="font-bold text-gray-900 text-sm">{value}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <p className="text-center text-xs text-gray-400 pb-4">
        © 2024 Kabadi Man · Built for efficient scrap pickup management
      </p>
    </div>
  )
}
