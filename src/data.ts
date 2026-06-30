/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ACUnit, ReminderSetting, MaintenanceLog, UserPersona, NotificationLog } from './types';

export const DEFAULT_AC_UNITS: ACUnit[] = [
  {
    id: 'ac-1',
    brand: 'Daikin',
    modelNumber: 'FTKF50TV16U',
    serialNumber: 'DKN-987216-A',
    capacity: 1.5,
    acType: 'Split',
    installationDate: '2024-05-12',
    purchaseDate: '2024-05-10',
    warrantyExpiryDate: '2027-05-12',
    roomName: 'Master Bedroom',
    location: 'Home (Residence)',
    installerDetails: 'Apex Coolers Ltd.',
    serviceProvider: 'Apex Coolers Ltd.'
  },
  {
    id: 'ac-2',
    brand: 'Mitsubishi Electric',
    modelNumber: 'MSY-GN18VF',
    serialNumber: 'ME-83521-B',
    capacity: 2.0,
    acType: 'Cassette',
    installationDate: '2025-02-15',
    purchaseDate: '2025-02-10',
    warrantyExpiryDate: '2028-02-15',
    roomName: 'Server Room',
    location: 'Tech Office HQ (Floor 3)',
    installerDetails: 'ProHVAC Systems',
    serviceProvider: 'ProHVAC Systems'
  },
  {
    id: 'ac-3',
    brand: 'Carrier',
    modelNumber: 'CAI18EK3R30F0',
    serialNumber: 'CR-54129-C',
    capacity: 1.0,
    acType: 'Window',
    installationDate: '2023-08-01',
    purchaseDate: '2023-07-28',
    warrantyExpiryDate: '2026-08-01',
    roomName: 'Guest Room',
    location: 'Home (Residence)',
    installerDetails: 'Self-Installed',
    serviceProvider: 'QuickFix HVAC'
  }
];

export const DEFAULT_REMINDERS: ReminderSetting[] = [
  {
    id: 'rem-1',
    acId: 'ac-1',
    title: 'Filter Cleaning',
    intervalDays: 30,
    lastCompletedDate: '2026-06-01',
    nextDueDate: '2026-07-01',
    status: 'Due Soon',
    category: 'Filter Cleaning'
  },
  {
    id: 'rem-2',
    acId: 'ac-1',
    title: 'Indoor Deep Cleaning',
    intervalDays: 90,
    lastCompletedDate: '2026-04-15',
    nextDueDate: '2026-07-15',
    status: 'Good',
    category: 'Indoor Cleaning'
  },
  {
    id: 'rem-3',
    acId: 'ac-2',
    title: 'Server Room Coil Wash',
    intervalDays: 90,
    lastCompletedDate: '2026-03-20',
    nextDueDate: '2026-06-20',
    status: 'Overdue',
    category: 'Coil Cleaning'
  },
  {
    id: 'rem-4',
    acId: 'ac-2',
    title: 'Gas Pressure & Leak Check',
    intervalDays: 180,
    lastCompletedDate: '2026-01-10',
    nextDueDate: '2026-07-10',
    status: 'Good',
    category: 'Gas Check'
  },
  {
    id: 'rem-5',
    acId: 'ac-3',
    title: 'Annual HVAC Safety Inspect',
    intervalDays: 365,
    lastCompletedDate: '2025-06-20',
    nextDueDate: '2026-06-20',
    status: 'Overdue',
    category: 'Annual Service'
  }
];

export const DEFAULT_LOGS: MaintenanceLog[] = [
  {
    id: 'log-1',
    acId: 'ac-1',
    serviceDate: '2026-06-01',
    serviceType: 'Filter Cleaning',
    technicianName: 'Marcus Vance',
    cost: 25.00,
    notes: 'Cleaned primary mesh filters. Checked airflow, operating at high efficiency.',
    invoiceFileName: 'inv_88271.pdf',
    status: 'Completed'
  },
  {
    id: 'log-2',
    acId: 'ac-2',
    serviceDate: '2026-03-20',
    serviceType: 'Indoor Deep Cleaning',
    technicianName: 'Sanjay Kumar',
    cost: 120.00,
    notes: 'Blower wheel jet-washed. Disinfected coil and condensation tray.',
    invoiceFileName: 'invoice_prohvac_993.pdf',
    status: 'Completed'
  },
  {
    id: 'log-3',
    acId: 'ac-1',
    serviceDate: '2026-04-15',
    serviceType: 'Indoor Deep Cleaning',
    technicianName: 'Marcus Vance',
    cost: 85.00,
    notes: 'Standard jet wash service. Slight leaf debris removed from drain tray.',
    status: 'Completed'
  }
];

export const DEFAULT_NOTIFICATIONS: NotificationLog[] = [
  {
    id: 'notif-1',
    acName: 'Server Room Mitsubishi',
    serviceTitle: 'Server Room Coil Wash',
    channel: 'Email',
    sentAt: '2026-06-13 09:00',
    status: 'Sent',
    message: 'Reminder: Your Server Room Mitsubishi (ac-2) requires a Coil Wash. Due on 2026-06-20.'
  },
  {
    id: 'notif-2',
    acName: 'Server Room Mitsubishi',
    serviceTitle: 'Server Room Coil Wash',
    channel: 'WhatsApp',
    sentAt: '2026-06-17 10:15',
    status: 'Sent',
    message: '⚠️ Overdue: Server Room Mitsubishi Coil Wash was due on 2026-06-20. Please schedule service!'
  },
  {
    id: 'notif-3',
    acName: 'Master Bedroom Daikin',
    serviceTitle: 'Filter Cleaning',
    channel: 'Push',
    sentAt: '2026-06-25 08:30',
    status: 'Sent',
    message: 'Time to wash the mesh filters on Master Bedroom Daikin!'
  }
];

export const PERSONAS: UserPersona[] = [
  {
    id: 'pers-1',
    name: 'Sarah Jenkins',
    role: 'Homeowner',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    quote: '"I want peace of mind knowing my family has clean, cool air without me having to remember the last service date."',
    painPoints: [
      'Forgets the last time filter was cleaned until someone sneezes.',
      'Loses physical paper warranties and service invoices.',
      'Struggles to calculate when an annual AC deep-clean is due.'
    ],
    needs: [
      'Simple automated notifications via Email and WhatsApp.',
      'A dashboard to see warranty expiration dates instantly.',
      'Quick history log to show technicians previous issues.'
    ]
  },
  {
    id: 'pers-2',
    name: 'David Carter',
    role: 'Office Manager',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    quote: '"With 12 AC units running in our server rooms and conference halls, I need one dashboard to manage everything to avoid downtime."',
    painPoints: [
      'AC failure in Server Room instantly risks server crashes.',
      'Hard to coordinate with multiple different HVAC service providers.',
      'Manual scheduling via spreadsheets leads to missed dates.'
    ],
    needs: [
      'Centralized overview of all units and current statuses.',
      'Aggressive alarm reminders for critical server ACs.',
      'Easy documentation storage for company audit reports.'
    ]
  },
  {
    id: 'pers-3',
    name: 'Alex Rivera',
    role: 'Property Manager',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    quote: '"I manage 5 properties with split AC units. Regular tenant filter maintenance prolongs compressor life, saving thousands of dollars."',
    painPoints: [
      'Tenants neglect filters, causing expensive compressor burnout.',
      'No way to verify if tenants actually washed filters as requested.',
      'Needs unified system to prove regular maintenance to landlords.'
    ],
    needs: [
      'Ability to categorize ACs by location and rental units.',
      'PDF report downloads to send to property owners showing upkeep.',
      'Shared calendar showing the entire property HVAC pipeline.'
    ]
  },
  {
    id: 'pers-4',
    name: 'Frank Martinez',
    role: 'HVAC Technician',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150',
    quote: '"When a customer shows me a complete service history, diagnosing compressor or gas leaks takes half the time."',
    painPoints: [
      'Customers have no records of when refrigerant was last charged.',
      'Unable to see previous technician notes or part replacements.',
      'Arrives on service calls with the wrong parts due to lack of model numbers.'
    ],
    needs: [
      'Clear digital registration of Brand, Model, and Serial numbers.',
      'Before & After photos and technician logs stored clearly.',
      'Standardized reminders matching manufacture requirements.'
    ]
  },
  {
    id: 'pers-5',
    name: 'Emily Wong',
    role: 'Admin',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
    quote: '"I monitor user activity, customize systemic interval templates, and manage regional service provider links."',
    painPoints: [
      'Static system templates cannot adjust for climate zones (desert vs humid).',
      'High volumes of failed notification deliveries (SMS/WhatsApp).',
      'Difficulty generating systemic usage metrics to report on subscriber trends.'
    ],
    needs: [
      'A secure control room to edit general notification templates.',
      'Logs of all delivered, failed, or pending notifications.',
      'Analytics suite showing average compliance and registered units.'
    ]
  }
];
