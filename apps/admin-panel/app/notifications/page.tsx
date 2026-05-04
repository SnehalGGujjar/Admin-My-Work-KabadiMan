'use client'

import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Bell, Info, AlertTriangle, CheckCircle, Package, RefreshCw, Send, Users, FileText, Check, X, Plus } from 'lucide-react'
import { notificationsAPI } from "@/lib/api"
import Link from 'next/link'

const TEMPLATES = [
  { id: 1, title: 'Turn Trash into Cash! 💸', body: "Schedule a pickup today and get the best rates for your scrap!", type: 'Promo' },
  { id: 2, title: 'Earth is smiling! 🌍', body: "You recycled 10kg this month. Keep going!", type: 'Milestone' },
  { id: 3, title: 'Wait! Don\'t throw that! 🛑', body: "Your old electronics are worth money. Sell them on KabadiMan!", type: 'Alert' },
  { id: 4, title: 'Prices are UP! 📈', body: "Scrap metal prices are high today! Clear your godown now and earn more.", type: 'Market' },
]

const MOCK_SENT = [
  { id: 1, recipient: 'Suresh Yadav', role: 'Partner', title: 'New Order Assigned', body: 'You have been assigned order KM250002 in HSR Layout', channel: 'In-App', status: 'delivered', date: 'May 04, 11:20' },
  { id: 2, recipient: 'Anil Kumar', role: 'Partner', title: 'Low Wallet Balance', body: 'Your wallet balance is below ₹1000. Please add funds.', channel: 'Both', status: 'sent', date: 'May 04, 11:20' },
  { id: 3, recipient: 'All Users', role: 'Customer', title: 'Turn Trash into Cash! 💸', body: 'Schedule a pickup today and get the best rates for your scrap!', channel: 'Push', status: 'delivered', date: 'May 03, 15:45' },
]

export default function NotificationsPage() {
  const [activeTab, setActiveTab] = useState<'sent' | 'received' | 'templates'>('sent')
  const [isSendModalOpen, setIsSendModalOpen] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [sendForm, setSendForm] = useState({ recipient: 'all_users', title: '', body: '', channel: 'push' })

  // Old Received System Logs
  const { data: rawData, isLoading, refetch } = useQuery({
    queryKey: ['notifications', 'all'],
    queryFn: () => notificationsAPI.getNotifications({}),
    refetchInterval: 15000,
  })

  const receivedNotifications = Array.isArray(rawData?.results) ? rawData.results : Array.isArray(rawData) ? rawData : []

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSending(true)
    try {
      if (sendForm.recipient.startsWith('all')) {
        await notificationsAPI.broadcastNotification({
          target: sendForm.recipient,
          title: sendForm.title,
          message: sendForm.body,
          channel: sendForm.channel
        })
      } else {
        await notificationsAPI.sendNotification({
          recipient_type: sendForm.recipient.includes('partner') ? 'partner' : 'user',
          title: sendForm.title,
          message: sendForm.body,
          channel: sendForm.channel
        })
      }
      alert(`✅ Notification sent successfully!`)
      setIsSendModalOpen(false)
      setSendForm({ recipient: 'all_users', title: '', body: '', channel: 'push' })
      refetch()
    } catch (err) {
      alert('Failed to send notification. Please check backend connection.')
    } finally {
      setIsSending(false)
    }
  }

  const useTemplate = (t: any) => {
    setSendForm(prev => ({ ...prev, title: t.title, body: t.body }))
    setIsSendModalOpen(true)
  }

  return (
    <div className="p-6 space-y-6 max-w-full bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-lg border shadow-sm">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
             <Link href="/" className="hover:text-green-600">Dashboard</Link>
             <span>›</span>
             <span className="font-medium text-gray-900">Notifications</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
          <p className="text-gray-500 text-sm mt-1">Manage alerts and communications</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="bg-white" onClick={() => refetch()}>
            <RefreshCw className="h-4 w-4 mr-2" /> Refresh
          </Button>
          <Button className="bg-green-600 hover:bg-green-700 text-white" onClick={() => setIsSendModalOpen(true)}>
            <Send className="h-4 w-4 mr-2" /> Send Notification
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="inline-flex bg-gray-100 p-1 rounded-lg border">
        <button
          onClick={() => setActiveTab('sent')}
          className={`px-6 py-2.5 text-sm font-semibold rounded-md transition-colors flex items-center gap-2 ${
            activeTab === 'sent' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <Send className="h-4 w-4" /> Sent
        </button>
        <button
          onClick={() => setActiveTab('received')}
          className={`px-6 py-2.5 text-sm font-semibold rounded-md transition-colors flex items-center gap-2 ${
            activeTab === 'received' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <Bell className="h-4 w-4" /> Received
        </button>
        <button
          onClick={() => setActiveTab('templates')}
          className={`px-6 py-2.5 text-sm font-semibold rounded-md transition-colors flex items-center gap-2 ${
            activeTab === 'templates' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <FileText className="h-4 w-4" /> Templates
        </button>
      </div>

      {/* Sent Tab */}
      {activeTab === 'sent' && (
        <Card className="border-0 shadow-sm rounded-xl overflow-hidden">
          <div className="p-6 border-b bg-white">
            <h2 className="text-xl font-bold text-gray-900">Sent Notifications</h2>
            <p className="text-sm text-gray-500 mt-0.5">Notifications sent to partners and customers</p>
          </div>
          <div className="overflow-x-auto bg-white">
            <table className="w-full text-sm text-left">
              <thead className="bg-white border-b text-gray-500">
                <tr>
                  <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Recipient</th>
                  <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Title</th>
                  <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider text-center">Channel</th>
                  <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider text-center">Status</th>
                  <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Sent At</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {MOCK_SENT.map((n) => (
                  <tr key={n.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                          <Users className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900">{n.recipient}</p>
                          <p className="text-xs text-gray-500">{n.role}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-bold text-gray-900">{n.title}</p>
                      <p className="text-xs text-gray-500 mt-0.5 truncate max-w-xs">{n.body}</p>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-gray-100 text-gray-600 border uppercase">
                        {n.channel}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold border uppercase ${n.status === 'delivered' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-blue-50 text-blue-700 border-blue-200'}`}>
                        {n.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-500 text-xs whitespace-nowrap">
                      {n.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Received Tab */}
      {activeTab === 'received' && (
        <Card className="border-0 shadow-sm rounded-xl overflow-hidden">
          <div className="p-6 border-b bg-white">
            <h2 className="text-xl font-bold text-gray-900">System Logs & Received Alerts</h2>
            <p className="text-sm text-gray-500 mt-0.5">Automated events from the KabadiMan backend</p>
          </div>
          <div className="bg-white">
            {isLoading ? (
              <div className="p-12 text-center text-gray-500">Loading logs...</div>
            ) : receivedNotifications.length === 0 ? (
              <div className="p-12 text-center text-gray-500">No recent system notifications.</div>
            ) : (
              <div className="divide-y divide-gray-100">
                {receivedNotifications.map((n: any) => (
                  <div key={n.id} className="p-4 px-6 hover:bg-gray-50 flex items-start gap-4 transition-colors">
                    <div className="mt-1 bg-gray-100 p-2 rounded-full">
                      <Bell className="h-4 w-4 text-gray-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className={`text-sm font-semibold ${!n.is_read ? 'text-gray-900' : 'text-gray-700'}`}>
                          {n.title}
                        </h4>
                        <span className="text-xs text-gray-400">
                          {new Date(n.created_at).toLocaleString('en-US', { month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className={`text-sm mt-1 ${!n.is_read ? 'text-gray-700 font-medium' : 'text-gray-500'}`}>
                        {n.message}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Card>
      )}

      {/* Templates Tab */}
      {activeTab === 'templates' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEMPLATES.map(t => (
            <Card key={t.id} className="border border-gray-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-green-500"></div>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-green-50 text-green-700 border border-green-200 uppercase">
                    {t.type}
                  </span>
                  <button onClick={() => useTemplate(t)} className="text-xs font-semibold text-blue-600 hover:underline">
                    Use Template
                  </button>
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{t.title}</h3>
                <p className="text-sm text-gray-600 line-clamp-3">{t.body}</p>
              </CardContent>
            </Card>
          ))}
          
          <div 
            onClick={() => setIsSendModalOpen(true)}
            className="border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center p-6 text-gray-500 hover:text-green-600 hover:border-green-400 hover:bg-green-50 transition-colors cursor-pointer min-h-[160px]"
          >
            <Plus className="h-8 w-8 mb-2" />
            <span className="font-semibold">Create Custom</span>
          </div>
        </div>
      )}

      {/* Send Notification Modal */}
      {isSendModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg mx-4 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center p-5 border-b bg-gray-50">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2"><Send className="h-5 w-5 text-green-600" /> Send Notification</h2>
              <button onClick={() => setIsSendModalOpen(false)} className="text-gray-400 hover:text-gray-600 p-1 rounded-md hover:bg-gray-200">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSend} className="p-6 space-y-5">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700">Recipient</label>
                <select 
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                  value={sendForm.recipient} onChange={e => setSendForm(prev => ({...prev, recipient: e.target.value}))}
                >
                  <option value="all_users">All Customers</option>
                  <option value="all_partners">All Partners</option>
                  <option value="all">Everyone (Broadcast)</option>
                  <option value="specific_partner">Specific Partner (Search...)</option>
                  <option value="specific_user">Specific Customer (Search...)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700">Notification Title (Hook)</label>
                <Input 
                  required
                  placeholder="e.g. Turn Trash into Cash! 💸"
                  value={sendForm.title} onChange={e => setSendForm(prev => ({...prev, title: e.target.value}))}
                  className="font-medium"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700">Message Body</label>
                <textarea 
                  required rows={3}
                  placeholder="The main content of the push notification..."
                  value={sendForm.body} onChange={e => setSendForm(prev => ({...prev, body: e.target.value}))}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 resize-none text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700">Delivery Channel</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-sm"><input type="radio" name="channel" checked={sendForm.channel==='push'} onChange={() => setSendForm(prev => ({...prev, channel: 'push'}))} /> Push Only</label>
                  <label className="flex items-center gap-2 text-sm"><input type="radio" name="channel" checked={sendForm.channel==='in_app'} onChange={() => setSendForm(prev => ({...prev, channel: 'in_app'}))} /> In-App Only</label>
                  <label className="flex items-center gap-2 text-sm"><input type="radio" name="channel" checked={sendForm.channel==='both'} onChange={() => setSendForm(prev => ({...prev, channel: 'both'}))} /> Both</label>
                </div>
              </div>

              <div className="pt-4 flex gap-3 justify-end border-t mt-6">
                <Button type="button" variant="outline" onClick={() => setIsSendModalOpen(false)} disabled={isSending}>Cancel</Button>
                <Button type="submit" className="bg-green-600 hover:bg-green-700 text-white min-w-[120px]" disabled={isSending}>
                  {isSending ? <><RefreshCw className="h-4 w-4 mr-2 animate-spin" /> Sending...</> : 'Send Now'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
