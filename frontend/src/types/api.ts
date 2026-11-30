// API Types for GA Tervina Nursing Healthcare System

export interface DashboardStats {
  totalPatients: number;
  totalDoctors: number;
  todayAppointments: number;
  monthlyRevenue: number;
  activePatients: number;
  pendingAppointments: number;
  totalRevenue: number;
  averageAge: number;
}

export interface User {
  id: string;
  username: string;
  email: string;
  role: 'admin' | 'doctor' | 'nurse' | 'receptionist' | 'staff';
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type Gender = 'male' | 'female' | 'other';

// Entity types below mirror the FastAPI response/request schemas in backend/schemas.
export interface Patient {
  id: number;
  patient_id: string;
  first_name: string;
  last_name: string;
  date_of_birth: string;
  gender: Gender;
  blood_group?: string | null;
  address: string;
  phone: string;
  email?: string | null;
  emergency_contact_name?: string | null;
  emergency_contact_phone?: string | null;
  emergency_contact_relationship?: string | null;
  insurance_provider?: string | null;
  insurance_number?: string | null;
  allergies?: string | null;
  medical_history?: string | null;
  created_at: string;
  updated_at?: string | null;
}

export type PatientCreate = Omit<Patient, 'id' | 'patient_id' | 'created_at' | 'updated_at'>;
export type PatientUpdate = Partial<PatientCreate>;

export type PatientSearchParams = {
  search?: string;
  skip?: number;
  limit?: number;
};

export interface Doctor {
  id: number;
  doctor_id: string;
  first_name: string;
  last_name: string;
  specialization: string;
  qualification: string;
  license_number: string;
  phone: string;
  email: string;
  address?: string | null;
  consultation_fee: number;
  is_active: boolean;
  created_at: string;
  updated_at?: string | null;
}

export type DoctorCreate = Omit<Doctor, 'id' | 'doctor_id' | 'is_active' | 'created_at' | 'updated_at'>;
export type DoctorUpdate = Partial<DoctorCreate> & { is_active?: boolean };

export type AppointmentStatus =
  | 'scheduled'
  | 'confirmed'
  | 'in_progress'
  | 'completed'
  | 'cancelled'
  | 'no_show';

export interface Appointment {
  id: number;
  appointment_id: string;
  patient_id: number;
  doctor_id: number;
  scheduled_datetime: string;
  duration_minutes: number;
  reason: string;
  notes?: string | null;
  status: AppointmentStatus;
  created_by?: number | null;
  created_at: string;
  updated_at?: string | null;
}

export type AppointmentCreate = Pick<
  Appointment,
  'patient_id' | 'doctor_id' | 'scheduled_datetime' | 'duration_minutes' | 'reason'
> & { notes?: string | null };
export type AppointmentUpdate = Partial<AppointmentCreate> & { status?: AppointmentStatus };

export type PaymentStatus = 'pending' | 'paid' | 'partial' | 'cancelled';

export interface BillItem {
  id?: number;
  bill_id?: number;
  item_name: string;
  description?: string | null;
  quantity: number;
  unit_price: number;
  total_price: number;
}

export interface Bill {
  id: number;
  bill_id: string;
  patient_id: number;
  appointment_id?: number | null;
  bill_date: string;
  due_date: string;
  subtotal: number;
  tax_amount: number;
  discount_amount: number;
  total_amount: number;
  paid_amount: number;
  payment_status: PaymentStatus;
  notes?: string | null;
  bill_items: BillItem[];
  created_at: string;
  updated_at?: string | null;
}

export type BillCreate = Pick<
  Bill,
  'patient_id' | 'bill_date' | 'due_date' | 'subtotal' | 'tax_amount' | 'discount_amount' | 'total_amount'
> & { appointment_id?: number | null; notes?: string | null; bill_items: BillItem[] };
export type BillUpdate = Partial<Omit<BillCreate, 'bill_items'>>;

export interface Notification {
  id: string;
  type: 'success' | 'warning' | 'error' | 'info';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
}

export interface SystemStatus {
  database: string;
  apiServer: string;
  storage: string;
  backup: string;
  responseTime: string;
  uptime: string;
  activeSessions: number;
  dataSync: string;
}

export interface RealTimeData {
  notifications: Notification[];
  systemStatus: SystemStatus;
}

export interface ChartData {
  label: string;
  value: number;
  color?: string;
}

export interface AnalyticsData {
  patientGrowth: ChartData[];
  revenueTrends: ChartData[];
  departmentDistribution: ChartData[];
  genderDistribution: ChartData[];
  ageGroupDistribution: ChartData[];
}

// Form Types
export interface PatientFormData {
  name: string;
  email: string;
  phone: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  bloodType: string;
  address: string;
  emergencyContact: string;
  emergencyPhone: string;
  allergies: string[];
  medications: string[];
  insurance: string;
  insuranceNumber: string;
  doctor: string;
}

export interface DoctorFormData {
  name: string;
  email: string;
  phone: string;
  specialization: string;
  department: string;
  experience: number;
  education: string;
  license: string;
  schedule: string;
}

export interface AppointmentFormData {
  patientId: string;
  doctorId: string;
  date: Date;
  time: string;
  type: 'consultation' | 'examination' | 'surgery' | 'follow_up' | 'emergency';
  notes: string;
  duration: number;
}

export interface BillFormData {
  patientId: string;
  amount: number;
  description: string;
  insuranceCoverage: number;
  dueDate: Date;
}


export interface InventoryItem {
  id: number;
  name: string;
  description?: string | null;
  category: string;
  unit: string;
  current_quantity: number;
  minimum_quantity: number;
  unit_price: number;
  supplier: string;
}

export interface MedicalRecord {
  id: number;
  patient_id: number;
  doctor_id: number;
  visit_date: string;
  chief_complaint?: string | null;
  diagnosis?: string | null;
  treatment_plan?: string | null;
  prescription_notes?: string | null;
  notes?: string | null;
  created_by?: number | null;
}

// Filter Types
export interface PatientFilters {
  status?: string;
  doctor?: string;
  ageRange?: [number, number];
  gender?: string;
  bloodType?: string;
}

export interface AppointmentFilters {
  status?: string;
  doctor?: string;
  patient?: string;
  dateRange?: [Date, Date];
  type?: string;
}

export interface BillFilters {
  status?: string;
  patient?: string;
  dateRange?: [Date, Date];
  amountRange?: [number, number];
}

// Search Types
export interface SearchResult {
  type: 'patient' | 'doctor' | 'appointment' | 'bill';
  id: string;
  title: string;
  subtitle: string;
  data: any;
}

// Pagination Types
export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Error Types
export interface ApiError {
  message: string;
  code: string;
  details?: any;
}

// Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  message?: string;
}

// Real-time Types
export interface RealTimeUpdate {
  type: 'patient' | 'appointment' | 'bill' | 'notification';
  action: 'create' | 'update' | 'delete';
  data: any;
  timestamp: Date;
}

// Dashboard Widget Types
export interface DashboardWidget {
  id: string;
  type: 'chart' | 'stats' | 'table' | 'list';
  title: string;
  data: any;
  config?: any;
}



