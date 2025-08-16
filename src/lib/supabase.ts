import { createClient } from '@supabase/supabase-js'

// Supabase configuration
// These values should be set in your environment variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'your-supabase-url'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-supabase-anon-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Types for our database tables
export interface Lead {
  id: string
  email: string
  name: string
  phone?: string
  source?: string
  created_at: string
}

export interface Purchase {
  id: string
  lead_id: string
  product_id: string
  amount: number
  status: 'pending' | 'completed' | 'failed' | 'refunded'
  payment_method?: string
  payment_id?: string
  created_at: string
  updated_at: string
}

export interface Testimonial {
  id: string
  name: string
  content: string
  image_url?: string
  video_url?: string
  is_active: boolean
  order_position: number
  created_at: string
}

export interface FAQ {
  id: string
  question: string
  answer: string
  order_position: number
  is_active: boolean
  created_at: string
}

// Helper functions for database operations
export const leadService = {
  async create(lead: Omit<Lead, 'id' | 'created_at'>) {
    const { data, error } = await supabase
      .from('leads')
      .insert([lead])
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  async getByEmail(email: string) {
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .eq('email', email)
      .single()
    
    if (error && error.code !== 'PGRST116') throw error
    return data
  }
}

export const testimonialService = {
  async getActive() {
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .eq('is_active', true)
      .order('order_position')
    
    if (error) throw error
    return data
  }
}

export const faqService = {
  async getActive() {
    const { data, error } = await supabase
      .from('faq')
      .select('*')
      .eq('is_active', true)
      .order('order_position')
    
    if (error) throw error
    return data
  }
}

export const purchaseService = {
  async create(purchase: Omit<Purchase, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('purchases')
      .insert([purchase])
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  async updateStatus(id: string, status: Purchase['status']) {
    const { data, error } = await supabase
      .from('purchases')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data
  }
}