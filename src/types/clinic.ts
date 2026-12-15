export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  photoUrl: string;
  photoKey?: string;
  feeInr: number;
  languages: string[];
  clinicName?: string;
  experienceYears?: number;
  rating?: number;
}

export interface Slot {
  id: string;
  doctorId: string;
  startsAt: string;
  endsAt: string;
  available: boolean;
}

export type BookingStatus = 'confirmed' | 'pending_sync' | 'cancelled';

export interface Booking {
  id: string;
  doctorId: string;
  slotId: string;
  doctorName: string;
  specialty: string;
  clinicName: string;
  date: string;
  startsAt: string;
  endsAt: string;
  feeInr: number;
  status: BookingStatus;
  createdAt: string;
  serviceName?: string;
}

export type DoseTiming = 'morning' | 'afternoon' | 'night';

export interface Medicine {
  id: string;
  name: string;
  dose: string;
  days: number;
  timing: DoseTiming[];
  instructions?: string;
}

export interface Prescription {
  id: string;
  issuedAt: string;
  doctorName: string;
  clinicName: string;
  diagnosis?: string;
  patientName?: string;
  medicines: Medicine[];
}

export interface MockNetworkSettings {
  slowLatency: boolean;
  failConfigFetch: boolean;
  failSlotsFetch: boolean;
  failBookingConfirm: boolean;
  emptyPrescriptions: boolean;
  emptySlots: boolean;
}

export interface BookingRequestPayload {
  doctorId: string;
  slotId: string;
}
