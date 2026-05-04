// User Types
export interface User {
  id: number
  phone: string
  name?: string
  email?: string
  address?: string
  is_verified: boolean
  created_at: string
  updated_at: string
}

// Partner Types
export interface Partner {
  id: number
  phone: string
  name: string
  email?: string
  vehicle_number?: string
  vehicle_type?: string
  current_location?: string
  location_lat?: number
  location_lng?: number
  status: 'active' | 'inactive'
  is_verified: boolean
  is_profile_completed: boolean
  rating?: number
  aadhaar_number?: string
  aadhaar_photo?: string
  license_number?: string
  license_photo?: string
  vehicle_rc?: string
  godown_address?: string
  godown_photo?: string
  created_at: string
  updated_at: string
}

// Order Types
export interface Order {
  id: number
  title: string
  user: User
  partner?: Partner
  scrap_type: string
  estimated_weight: number
  estimated_price: number
  pickup_address: string
  pickup_time: string
  status: 'pending' | 'assigned' | 'accepted' | 'on_way' | 'arrived' | 'otp_verified' | 'invoice_pending' | 'completed' | 'cancelled'
  arrival_otp?: string
  arrival_otp_verified?: boolean
  completion_otp?: string
  completion_otp_verified?: boolean
  created_at: string
  updated_at: string
}

// Invoice Types
export interface Invoice {
  id: number
  order: Order
  customer_invoice: {
    items: InvoiceItem[]
    total_amount: number
    status: 'pending' | 'approved' | 'paid'
  }
  partner_invoice: {
    items: InvoiceItem[]
    total_amount: number
    status: 'pending' | 'approved' | 'paid'
  }
  commission: number
  status: 'pending' | 'approved' | 'paid'
  created_at: string
  updated_at: string
}

export interface InvoiceItem {
  description: string
  quantity: number
  rate: number
  total: number
}

// Pricing Types
export interface Pricing {
  id: number
  scrap_type: string
  customer_rate: number
  partner_rate: number
  is_active: boolean
  created_at: string
  updated_at: string
}

// API Response Types
export interface ApiResponse<T> {
  results?: T[]
  count?: number
  next?: string
  previous?: string
}

// KPI Types
export interface KPIData {
  new_orders_today: number
  scheduled_orders_today: number
  ongoing_orders: number
  completed_orders: number
  cancelled_orders: number
  live_partners: number
  pending_invoice_approvals: number
  today_revenue: number
  total_revenue: number
  gmv: number
  avg_order_value: number
  avg_revenue_per_order: number
  total_scrap_weight: number
  leads: number
  repeat_orders: number
  repeat_rate: number
}

// Filter Types
export interface OrderFilters {
  date_from?: string
  date_to?: string
  status?: string
  partner_id?: number
  user_id?: number
}

export interface DateRange {
  from: string
  to: string
}
