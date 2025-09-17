// 기존 Supabase 테이블과 충돌을 피하기 위해 cash_flow_ 접두사 사용
export interface Database {
  public: {
    Tables: {
      // 현금 흐름 관련 테이블들 (cash_flow_ 접두사로 네임스페이스 분리)
      cash_flow_users: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          email: string
          full_name: string | null
          avatar_url: string | null
          timezone: string
          currency: string
        }
        Insert: {
          id: string
          created_at?: string
          updated_at?: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          timezone?: string
          currency?: string
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          timezone?: string
          currency?: string
        }
      }
      cash_flow_categories: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          user_id: string
          name: string
          description: string | null
          color: string
          icon: string
          type: 'income' | 'expense'
          is_default: boolean
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          user_id: string
          name: string
          description?: string | null
          color?: string
          icon?: string
          type: 'income' | 'expense'
          is_default?: boolean
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          user_id?: string
          name?: string
          description?: string | null
          color?: string
          icon?: string
          type?: 'income' | 'expense'
          is_default?: boolean
        }
      }
      cash_flow_transactions: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          user_id: string
          category_id: string
          amount: number
          description: string
          transaction_date: string
          type: 'income' | 'expense'
          payment_method: string | null
          tags: string[] | null
          receipt_url: string | null
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          user_id: string
          category_id: string
          amount: number
          description: string
          transaction_date: string
          type: 'income' | 'expense'
          payment_method?: string | null
          tags?: string[] | null
          receipt_url?: string | null
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          user_id?: string
          category_id?: string
          amount?: number
          description?: string
          transaction_date?: string
          type?: 'income' | 'expense'
          payment_method?: string | null
          tags?: string[] | null
          receipt_url?: string | null
        }
      }
      cash_flow_budgets: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          user_id: string
          category_id: string
          amount: number
          period: 'weekly' | 'monthly' | 'yearly'
          start_date: string
          end_date: string
          is_active: boolean
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          user_id: string
          category_id: string
          amount: number
          period: 'weekly' | 'monthly' | 'yearly'
          start_date: string
          end_date: string
          is_active?: boolean
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          user_id?: string
          category_id?: string
          amount?: number
          period?: 'weekly' | 'monthly' | 'yearly'
          start_date?: string
          end_date?: string
          is_active?: boolean
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      transaction_type: 'income' | 'expense'
      budget_period: 'weekly' | 'monthly' | 'yearly'
    }
  }
}