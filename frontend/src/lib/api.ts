import axios, { AxiosError } from 'axios'
import { ROUTES } from '@/lib/constants'

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

const TOKEN_KEY = 'access_token'
const USER_KEY = 'user_data'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})

// Attach the JWT (if any) to every request. Authorization is enforced by the
// backend; the frontend never decides what a user is allowed to do.
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem(TOKEN_KEY)
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  }
  return config
})

// On 401 (expired/invalid token) clear the session and send the user to login.
// Failed login attempts are excluded so the form can show its own error.
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const url = error.config?.url ?? ''
    if (
      error.response?.status === 401 &&
      typeof window !== 'undefined' &&
      !url.includes('/auth/login')
    ) {
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(USER_KEY)
      if (window.location.pathname !== ROUTES.LOGIN) {
        window.location.href = ROUTES.LOGIN
      }
    }
    return Promise.reject(error)
  }
)

// Generic CRUD helper. `listPath` is used for list/create, `itemPath` for the rest.
// Backend routes for patients/doctors/appointments are registered with a trailing
// slash ("/patients/"), so those list paths keep it to avoid a redirect.
function crud(listPath: string, itemPath: string = listPath.replace(/\/$/, '')) {
  return {
    getAll: async (params?: Record<string, unknown>) =>
      (await api.get(listPath, { params })).data,
    getById: async (id: string | number) =>
      (await api.get(`${itemPath}/${id}`)).data,
    create: async (data: unknown) => (await api.post(listPath, data)).data,
    update: async (id: string | number, data: unknown) =>
      (await api.put(`${itemPath}/${id}`, data)).data,
    delete: async (id: string | number) =>
      (await api.delete(`${itemPath}/${id}`)).data,
  }
}

export const authAPI = {
  // The backend uses OAuth2PasswordRequestForm, so credentials go as form data.
  login: async (credentials: { username: string; password: string }) => {
    const body = new URLSearchParams()
    body.append('username', credentials.username)
    body.append('password', credentials.password)
    const res = await api.post('/auth/login', body, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    })
    return res.data
  },
  logout: async () => (await api.post('/auth/logout')).data,
  getCurrentUser: async () => (await api.get('/auth/me')).data,
}

export const patientsAPI = crud('/patients/')
export const doctorsAPI = crud('/doctors/')
export const appointmentsAPI = crud('/appointments/')
export const billingAPI = crud('/billing/bills')

export const dashboardAPI = {
  getStats: async () => (await api.get('/dashboard/stats')).data,
  getStatsDev: async () => (await api.get('/dashboard/stats/dev')).data,
}

// ---------------------------------------------------------------------------
// The backend has no endpoints for the modules below yet. Reads return empty
// results so pages render; writes fail loudly instead of pretending to save.
// Replace these once the matching FastAPI routers exist.
// ---------------------------------------------------------------------------
const notImplemented = (name: string) => async (_data?: unknown): Promise<never> => {
  throw new Error(`${name} is not available: the backend has no endpoint for it yet.`)
}

export const inventoryAPI = {
  getAll: async () => [] as unknown[],
  create: notImplemented('Inventory'),
}

export const recordsAPI = {
  getAll: async () => [] as unknown[],
  create: notImplemented('Medical records'),
}

export const analyticsAPI = {
  getGenderDistribution: async () => [] as unknown[],
  getAgeGroupDistribution: async () => [] as unknown[],
  getDepartmentDistribution: async () => [] as unknown[],
  getPatientGrowth: async () => [] as unknown[],
  getRevenueTrends: async () => [] as unknown[],
}

export default api
