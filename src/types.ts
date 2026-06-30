/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ACUnit {
  id: string;
  brand: string;
  modelNumber: string;
  serialNumber: string;
  capacity: number; // in Tonnes (e.g. 1.5, 2.0)
  acType: 'Split' | 'Window' | 'Cassette' | 'Tower' | 'Portable';
  installationDate: string;
  purchaseDate: string;
  warrantyExpiryDate: string;
  roomName: string;
  location: string; // e.g. Home, Office, Property A
  installerDetails: string;
  serviceProvider: string;
}

export interface ReminderSetting {
  id: string;
  acId: string;
  title: string;
  intervalDays: number; // e.g. 30 days for filters
  lastCompletedDate: string;
  nextDueDate: string;
  status: 'Good' | 'Due Soon' | 'Overdue';
  category: 'Filter Cleaning' | 'Indoor Cleaning' | 'Outdoor Cleaning' | 'Annual Service' | 'Gas Check' | 'Coil Cleaning' | 'Drain Pipe' | 'Safety check' | 'AMC Renewal';
}

export interface MaintenanceLog {
  id: string;
  acId: string;
  serviceDate: string;
  serviceType: string;
  technicianName: string;
  cost: number;
  notes: string;
  invoiceFileName?: string;
  beforePhoto?: string;
  afterPhoto?: string;
  status: 'Completed' | 'Missed' | 'Scheduled';
}

export interface NotificationLog {
  id: string;
  acName: string;
  serviceTitle: string;
  channel: 'Email' | 'SMS' | 'WhatsApp' | 'Push' | 'In-App';
  sentAt: string;
  status: 'Sent' | 'Failed' | 'Pending';
  message: string;
}

export interface UserPersona {
  id: string;
  name: string;
  role: 'Homeowner' | 'Office Manager' | 'Property Manager' | 'HVAC Technician' | 'Admin';
  avatar: string;
  quote: string;
  painPoints: string[];
  needs: string[];
}

export interface ServiceEnquiry {
  id: string;
  serviceNumber: string; // Auto-generated/entered (e.g., SRV-8271)
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  acBrand: string;
  acType: string;
  serialNumber: string; // The service number / serial number of their unit
  enquiryType: 'Not Cooling' | 'Water Leakage' | 'Strange Noise' | 'Gas Leak / Refill' | 'Regular Service' | 'New Installation' | 'Other';
  description: string;
  preferredDate: string;
  submittedAt: string;
  status: 'Pending' | 'Assigned' | 'Resolved';
}

