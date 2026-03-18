/**
 * API Service Configuration
 * Prepared for future API integrations with axios-like pattern using fetch
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.nexusai.com.br'

interface ApiResponse<T> {
  data: T
  status: number
  message?: string
}

interface ApiError {
  message: string
  status: number
}

class ApiService {
  private baseUrl: string

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`
    
    const defaultHeaders: HeadersInit = {
      'Content-Type': 'application/json',
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          ...defaultHeaders,
          ...options.headers,
        },
      })

      const data = await response.json()

      if (!response.ok) {
        throw {
          message: data.message || 'An error occurred',
          status: response.status,
        } as ApiError
      }

      return {
        data,
        status: response.status,
      }
    } catch (error) {
      if ((error as ApiError).status) {
        throw error
      }
      throw {
        message: 'Network error',
        status: 500,
      } as ApiError
    }
  }

  async get<T>(endpoint: string, params?: Record<string, string>): Promise<ApiResponse<T>> {
    const queryString = params ? `?${new URLSearchParams(params)}` : ''
    return this.request<T>(`${endpoint}${queryString}`, {
      method: 'GET',
    })
  }

  async post<T>(endpoint: string, body?: unknown): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined,
    })
  }

  async put<T>(endpoint: string, body?: unknown): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: body ? JSON.stringify(body) : undefined,
    })
  }

  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'DELETE',
    })
  }
}

// Export singleton instance
export const api = new ApiService()

// Example API endpoints for future implementation
export const endpoints = {
  // Leads
  leads: {
    list: '/leads',
    create: '/leads',
    get: (id: string) => `/leads/${id}`,
    update: (id: string) => `/leads/${id}`,
    delete: (id: string) => `/leads/${id}`,
  },
  // Contacts
  contacts: {
    list: '/contacts',
    create: '/contacts',
    get: (id: string) => `/contacts/${id}`,
  },
  // Campaigns
  campaigns: {
    list: '/campaigns',
    create: '/campaigns',
    start: (id: string) => `/campaigns/${id}/start`,
    stop: (id: string) => `/campaigns/${id}/stop`,
  },
  // Analytics
  analytics: {
    dashboard: '/analytics/dashboard',
    conversions: '/analytics/conversions',
    calls: '/analytics/calls',
  },
  // Demo Request
  demo: {
    request: '/demo/request',
  },
}

// Type definitions for API responses
export interface Lead {
  id: string
  name: string
  email: string
  phone: string
  company?: string
  status: 'new' | 'contacted' | 'qualified' | 'converted'
  createdAt: string
}

export interface DemoRequest {
  name: string
  email: string
  phone: string
  company: string
  employees: string
  message?: string
}
