/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  Calendar as CalendarIcon, 
  Bell, 
  FileText, 
  Check, 
  DollarSign, 
  Upload, 
  AlertCircle, 
  RefreshCw, 
  Layers, 
  ChevronRight, 
  Sliders, 
  ExternalLink, 
  UserCheck, 
  Wrench, 
  BarChart3, 
  User, 
  Sparkles, 
  X, 
  Filter,
  Search,
  CheckCircle2,
  AlertTriangle,
  Info,
  SlidersHorizontal,
  Mail,
  MapPin,
  Clock,
  PhoneCall,
  Download,
  CalendarDays,
  MessageSquare,
  ClipboardList
} from 'lucide-react';
import { ACUnit, ReminderSetting, MaintenanceLog, UserPersona, NotificationLog, ServiceEnquiry } from '../types';
import { DEFAULT_AC_UNITS, DEFAULT_REMINDERS, DEFAULT_LOGS, DEFAULT_NOTIFICATIONS, PERSONAS } from '../data';

export default function Dashboard() {
  // State from local storage or defaults
  const [acUnits, setAcUnits] = useState<ACUnit[]>(() => {
    const saved = localStorage.getItem('ac_units');
    return saved ? JSON.parse(saved) : DEFAULT_AC_UNITS;
  });

  const [reminders, setReminders] = useState<ReminderSetting[]>(() => {
    const saved = localStorage.getItem('ac_reminders');
    return saved ? JSON.parse(saved) : DEFAULT_REMINDERS;
  });

  const [logs, setLogs] = useState<MaintenanceLog[]>(() => {
    const saved = localStorage.getItem('ac_logs');
    return saved ? JSON.parse(saved) : DEFAULT_LOGS;
  });

  const [notifications, setNotifications] = useState<NotificationLog[]>(() => {
    const saved = localStorage.getItem('ac_notifications');
    return saved ? JSON.parse(saved) : DEFAULT_NOTIFICATIONS;
  });

  const [enquiries, setEnquiries] = useState<ServiceEnquiry[]>(() => {
    const saved = localStorage.getItem('ac_enquiries');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'enq-1',
        serviceNumber: 'SRV-8291',
        customerName: 'Aarav Mehta',
        customerPhone: '+91 98765 43210',
        customerEmail: 'aarav.mehta@gmail.com',
        acBrand: 'Daikin',
        acType: 'Split',
        serialNumber: 'DKN-987216-A',
        enquiryType: 'Not Cooling',
        description: 'AC turns on but does not blow cold air. The outdoor unit is making a low humming sound.',
        preferredDate: '2026-07-02',
        submittedAt: '2026-06-29 14:30',
        status: 'Pending'
      },
      {
        id: 'enq-2',
        serviceNumber: 'SRV-4185',
        customerName: 'Priya Sharma',
        customerPhone: '+91 91234 56789',
        customerEmail: 'priya.sharma@yahoo.co.in',
        acBrand: 'Mitsubishi Electric',
        acType: 'Cassette',
        serialNumber: 'ME-83521-B',
        enquiryType: 'Water Leakage',
        description: 'Water is dripping from the indoor unit continuously.',
        preferredDate: '2026-06-30',
        submittedAt: '2026-06-28 10:15',
        status: 'Assigned'
      }
    ];
  });

  // Customer Enquiry Form States
  const [enqServiceNumber, setEnqServiceNumber] = useState('');
  const [enqCustomerName, setEnqCustomerName] = useState('');
  const [enqCustomerPhone, setEnqCustomerPhone] = useState('');
  const [enqCustomerEmail, setEnqCustomerEmail] = useState('');
  const [enqAcBrand, setEnqAcBrand] = useState('');
  const [enqAcType, setEnqAcType] = useState('Split');
  const [enqSerialNumber, setEnqSerialNumber] = useState('');
  const [enqType, setEnqType] = useState<ServiceEnquiry['enquiryType']>('Regular Service');
  const [enqDescription, setEnqDescription] = useState('');
  const [enqPreferredDate, setEnqPreferredDate] = useState('2026-07-01');

  // Track enquiry search query
  const [trackEnquiryQuery, setTrackEnquiryQuery] = useState('');
  const [trackedEnquiry, setTrackedEnquiry] = useState<ServiceEnquiry | null>(null);

  // Navigation & Filtering State
  const [activeTab, setActiveTab] = useState<'overview' | 'reminders' | 'calendar' | 'history' | 'notifications' | 'admin' | 'enquiry'>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('All');
  const [emulatedPersona, setEmulatedPersona] = useState<UserPersona | null>(null);

  // Form Modals
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingUnit, setEditingUnit] = useState<ACUnit | null>(null);
  const [showCompleteModal, setShowCompleteModal] = useState<ReminderSetting | null>(null);
  const [showDetailModal, setShowDetailModal] = useState<ACUnit | null>(null);

  // Form States (Add/Edit AC)
  const [formBrand, setFormBrand] = useState('');
  const [formModel, setFormModel] = useState('');
  const [formSerial, setFormSerial] = useState('');
  const [formCapacity, setFormCapacity] = useState(1.5);
  const [formType, setFormType] = useState<ACUnit['acType']>('Split');
  const [formInstallDate, setFormInstallDate] = useState('2026-01-15');
  const [formPurchaseDate, setFormPurchaseDate] = useState('2026-01-10');
  const [formWarrantyDate, setFormWarrantyDate] = useState('2029-01-15');
  const [formRoomName, setFormRoomName] = useState('');
  const [formLocation, setFormLocation] = useState('Home (Residence)');
  const [formInstaller, setFormInstaller] = useState('');
  const [formServiceProvider, setFormServiceProvider] = useState('');

  // Form States (Complete Service)
  const [serviceDate, setServiceDate] = useState('2026-06-29');
  const [serviceTechName, setServiceTechName] = useState('');
  const [serviceCost, setServiceCost] = useState(50);
  const [serviceNotes, setServiceNotes] = useState('');
  const [invoiceFile, setInvoiceFile] = useState<File | null>(null);
  const [uploadedInvoiceName, setUploadedInvoiceName] = useState('');
  const [beforePhotoFile, setBeforePhotoFile] = useState<string | null>(null);
  const [afterPhotoFile, setAfterPhotoFile] = useState<string | null>(null);

  // General Notification Setting Toggles
  const [notifChannels, setNotifChannels] = useState({
    Email: true,
    SMS: false,
    WhatsApp: true,
    Push: true,
    'In-App': true
  });
  const [notifOffsets, setNotifOffsets] = useState({
    '7 Days Before': true,
    '3 Days Before': true,
    '1 Day Before': true,
    'On Due Date': true,
    'Overdue Reminder': true
  });

  // Admin systemic intervals
  const [systemIntervals, setSystemIntervals] = useState({
    'Filter Cleaning': 30,
    'Indoor Cleaning': 90,
    'Outdoor Cleaning': 180,
    'Annual Service': 365,
    'Gas Check': 180,
    'Coil Cleaning': 90,
    'Drain Pipe': 90,
    'Safety check': 365
  });

  // Calendar State
  const [currentCalendarMonth, setCurrentCalendarMonth] = useState(5); // June (0-indexed 5)
  const [currentCalendarYear, setCurrentCalendarYear] = useState(2026);

  // Simple feedback notification system
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('ac_units', JSON.stringify(acUnits));
  }, [acUnits]);

  useEffect(() => {
    localStorage.setItem('ac_reminders', JSON.stringify(reminders));
  }, [reminders]);

  useEffect(() => {
    localStorage.setItem('ac_logs', JSON.stringify(logs));
  }, [logs]);

  useEffect(() => {
    localStorage.setItem('ac_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('ac_enquiries', JSON.stringify(enquiries));
  }, [enquiries]);

  // Compute stats
  const stats = React.useMemo(() => {
    const activeReminders = reminders.filter(r => acUnits.some(ac => ac.id === r.acId));
    const overdueCount = activeReminders.filter(r => r.status === 'Overdue').length;
    const dueSoonCount = activeReminders.filter(r => r.status === 'Due Soon').length;
    
    // Warranty status (expiring in next 6 months)
    const today = new Date('2026-06-29');
    const sixMonthsLater = new Date('2026-12-29');
    const warrantyExpiringCount = acUnits.filter(ac => {
      const exp = new Date(ac.warrantyExpiryDate);
      return exp > today && exp <= sixMonthsLater;
    }).length;

    // Get next scheduled date
    let nextScheduled = 'None';
    const futureReminders = activeReminders
      .filter(r => new Date(r.nextDueDate) >= today)
      .sort((a, b) => new Date(a.nextDueDate).getTime() - new Date(b.nextDueDate).getTime());
    if (futureReminders.length > 0) {
      nextScheduled = futureReminders[0].nextDueDate;
    }

    return {
      totalUnits: acUnits.length,
      overdue: overdueCount,
      dueSoon: dueSoonCount,
      expiringWarranty: warrantyExpiringCount,
      nextScheduled
    };
  }, [acUnits, reminders]);

  // Unique list of locations for filtering
  const locationsList = React.useMemo(() => {
    const set = new Set(acUnits.map(ac => ac.location));
    return ['All', ...Array.from(set)];
  }, [acUnits]);

  // Handle emulating personas
  const handleEmulatePersona = (persona: UserPersona) => {
    setEmulatedPersona(persona);
    triggerToast(`Switched view: Emulating ${persona.name} (${persona.role})`);
    
    // Auto configure filters or tabs depending on persona
    if (persona.role === 'Office Manager') {
      setLocationFilter('Tech Office HQ (Floor 3)');
      setActiveTab('overview');
    } else if (persona.role === 'Property Manager') {
      setLocationFilter('All');
      setActiveTab('history');
    } else if (persona.role === 'HVAC Technician') {
      setLocationFilter('All');
      setActiveTab('overview');
    } else if (persona.role === 'Admin') {
      setActiveTab('admin');
    } else {
      setLocationFilter('Home (Residence)');
      setActiveTab('overview');
    }
  };

  // Reset Emulation
  const handleResetEmulation = () => {
    setEmulatedPersona(null);
    setLocationFilter('All');
    setActiveTab('overview');
    triggerToast('Persona emulation reset to General View');
  };

  // Filtered AC units based on search & location
  const filteredAcUnits = React.useMemo(() => {
    return acUnits.filter(ac => {
      const matchesLocation = locationFilter === 'All' || ac.location === locationFilter;
      const query = searchQuery.toLowerCase();
      const matchesSearch = !searchQuery || 
        ac.brand.toLowerCase().includes(query) || 
        ac.modelNumber.toLowerCase().includes(query) || 
        ac.roomName.toLowerCase().includes(query) ||
        ac.serialNumber.toLowerCase().includes(query);
      return matchesLocation && matchesSearch;
    });
  }, [acUnits, locationFilter, searchQuery]);

  // Handle Add New AC unit
  const handleAddAC = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formBrand || !formRoomName || !formModel) {
      alert('Please fill out Brand, Room/Area Name, and Model Number!');
      return;
    }

    const newId = `ac-${Date.now()}`;
    const newAc: ACUnit = {
      id: newId,
      brand: formBrand,
      modelNumber: formModel,
      serialNumber: formSerial || `SN-${Math.floor(100000 + Math.random() * 900000)}`,
      capacity: formCapacity,
      acType: formType,
      installationDate: formInstallDate,
      purchaseDate: formPurchaseDate,
      warrantyExpiryDate: formWarrantyDate,
      roomName: formRoomName,
      location: formLocation,
      installerDetails: formInstaller || 'Independent Contractor',
      serviceProvider: formServiceProvider || 'General Service Vendor'
    };

    setAcUnits([...acUnits, newAc]);

    // Automatically generate smart maintenance reminders for this unit based on parameters!
    const generatedReminders: ReminderSetting[] = [
      {
        id: `rem-${Date.now()}-1`,
        acId: newId,
        title: 'Filter Cleaning',
        intervalDays: systemIntervals['Filter Cleaning'],
        lastCompletedDate: formInstallDate,
        nextDueDate: calculateDueDate(formInstallDate, systemIntervals['Filter Cleaning']),
        status: 'Good',
        category: 'Filter Cleaning'
      },
      {
        id: `rem-${Date.now()}-2`,
        acId: newId,
        title: 'Indoor Deep Cleaning',
        intervalDays: systemIntervals['Indoor Cleaning'],
        lastCompletedDate: formInstallDate,
        nextDueDate: calculateDueDate(formInstallDate, systemIntervals['Indoor Cleaning']),
        status: 'Good',
        category: 'Indoor Cleaning'
      },
      {
        id: `rem-${Date.now()}-3`,
        acId: newId,
        title: 'Outdoor Compressor Jet Wash',
        intervalDays: systemIntervals['Outdoor Cleaning'],
        lastCompletedDate: formInstallDate,
        nextDueDate: calculateDueDate(formInstallDate, systemIntervals['Outdoor Cleaning']),
        status: 'Good',
        category: 'Outdoor Cleaning'
      },
      {
        id: `rem-${Date.now()}-4`,
        acId: newId,
        title: 'Annual HVAC Safety Audit',
        intervalDays: systemIntervals['Annual Service'],
        lastCompletedDate: formInstallDate,
        nextDueDate: calculateDueDate(formInstallDate, systemIntervals['Annual Service']),
        status: 'Good',
        category: 'Annual Service'
      }
    ];

    setReminders(prev => [...prev, ...generatedReminders]);
    setShowAddModal(false);
    resetForm();
    triggerToast(`Successfully registered ${formBrand} AC for ${formRoomName}! 4 standard reminders set.`);
  };

  // Helper date adder
  const calculateDueDate = (startDateStr: string, days: number): string => {
    const date = new Date(startDateStr);
    date.setDate(date.getDate() + days);
    return date.toISOString().split('T')[0];
  };

  // Reset form inputs
  const resetForm = () => {
    setFormBrand('');
    setFormModel('');
    setFormSerial('');
    setFormCapacity(1.5);
    setFormType('Split');
    setFormInstallDate('2026-01-15');
    setFormPurchaseDate('2026-01-10');
    setFormWarrantyDate('2029-01-15');
    setFormRoomName('');
    setFormLocation('Home (Residence)');
    setFormInstaller('');
    setFormServiceProvider('');
    setEditingUnit(null);
  };

  // Handle Edit AC
  const startEditAC = (ac: ACUnit) => {
    setEditingUnit(ac);
    setFormBrand(ac.brand);
    setFormModel(ac.modelNumber);
    setFormSerial(ac.serialNumber);
    setFormCapacity(ac.capacity);
    setFormType(ac.acType);
    setFormInstallDate(ac.installationDate);
    setFormPurchaseDate(ac.purchaseDate);
    setFormWarrantyDate(ac.warrantyExpiryDate);
    setFormRoomName(ac.roomName);
    setFormLocation(ac.location);
    setFormInstaller(ac.installerDetails);
    setFormServiceProvider(ac.serviceProvider);
    setShowAddModal(true);
  };

  const handleUpdateAC = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUnit) return;

    const updated = acUnits.map(ac => {
      if (ac.id === editingUnit.id) {
        return {
          ...ac,
          brand: formBrand,
          modelNumber: formModel,
          serialNumber: formSerial,
          capacity: formCapacity,
          acType: formType,
          installationDate: formInstallDate,
          purchaseDate: formPurchaseDate,
          warrantyExpiryDate: formWarrantyDate,
          roomName: formRoomName,
          location: formLocation,
          installerDetails: formInstaller,
          serviceProvider: formServiceProvider
        };
      }
      return ac;
    });

    setAcUnits(updated);
    setShowAddModal(false);
    resetForm();
    triggerToast('AC Unit detailed parameters updated successfully.');
  };

  // Delete AC
  const handleDeleteAC = (id: string, name: string) => {
    if (confirm(`Are you sure you want to de-register ${name}? This will erase all connected schedules.`)) {
      setAcUnits(acUnits.filter(ac => ac.id !== id));
      setReminders(reminders.filter(r => r.acId !== id));
      triggerToast(`De-registered ${name} and wiped schedules.`);
    }
  };

  // Complete Reminder Modal Action
  const handleOpenCompleteModal = (rem: ReminderSetting) => {
    setShowCompleteModal(rem);
    setServiceDate(new Date().toISOString().split('T')[0]);
    setServiceTechName('');
    setServiceCost(rem.category === 'Filter Cleaning' ? 0 : 75);
    setServiceNotes('');
    setInvoiceFile(null);
    setUploadedInvoiceName('');
    setBeforePhotoFile(null);
    setAfterPhotoFile(null);
  };

  const handleSaveCompletion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!showCompleteModal) return;

    // Recalculate next due date
    const nextDue = calculateDueDate(serviceDate, showCompleteModal.intervalDays);

    // Update active reminder state
    const updatedReminders = reminders.map(r => {
      if (r.id === showCompleteModal.id) {
        return {
          ...r,
          lastCompletedDate: serviceDate,
          nextDueDate: nextDue,
          status: 'Good' as const
        };
      }
      return r;
    });

    setReminders(updatedReminders);

    // Create log entry
    const newLog: MaintenanceLog = {
      id: `log-${Date.now()}`,
      acId: showCompleteModal.acId,
      serviceDate: serviceDate,
      serviceType: showCompleteModal.title,
      technicianName: serviceTechName || 'DIY (Self-Service)',
      cost: Number(serviceCost) || 0,
      notes: serviceNotes || 'Preventive cleaning completed efficiently.',
      invoiceFileName: uploadedInvoiceName || undefined,
      beforePhoto: beforePhotoFile || undefined,
      afterPhoto: afterPhotoFile || undefined,
      status: 'Completed'
    };

    setLogs([newLog, ...logs]);

    // Push simulated notification
    const unit = acUnits.find(u => u.id === showCompleteModal.acId);
    const newNotif: NotificationLog = {
      id: `notif-${Date.now()}`,
      acName: unit ? `${unit.brand} (${unit.roomName})` : 'Air Conditioner',
      serviceTitle: showCompleteModal.title,
      channel: 'In-App',
      sentAt: `${serviceDate} 12:00`,
      status: 'Sent',
      message: `System: Registered service confirmation of "${showCompleteModal.title}" for ${unit?.roomName || 'AC'}. Cost: ₹${serviceCost}. Next cycle due ${nextDue}.`
    };

    setNotifications([newNotif, ...notifications]);
    setShowCompleteModal(null);
    triggerToast(`Logged maintenance entry. Next due date set to ${nextDue}!`);
  };

  // File Upload Simulations
  const simulateInvoiceUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedInvoiceName(file.name);
      triggerToast(`Simulated receipt upload of "${file.name}" completed.`);
    }
  };

  const simulatePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'before' | 'after') => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      // Create a fake base64 or placeholder URL for render
      const fakeUrl = URL.createObjectURL(file);
      if (type === 'before') {
        setBeforePhotoFile(fakeUrl);
      } else {
        setAfterPhotoFile(fakeUrl);
      }
      triggerToast(`Uploaded simulated ${type} photo.`);
    }
  };

  // Immediate Broadcast Simulation
  const handleImmediateBroadcast = () => {
    // Generate a new test alert
    const activeRem = reminders.find(r => r.status === 'Overdue') || reminders[0];
    const unit = acUnits.find(u => u.id === activeRem.acId);
    const channelsToBroadcast = Object.entries(notifChannels)
      .filter(([_, active]) => active)
      .map(([name]) => name);

    if (channelsToBroadcast.length === 0) {
      alert('Please activate at least one notification channel in the Settings panel!');
      return;
    }

    const chosenChannel = channelsToBroadcast[Math.floor(Math.random() * channelsToBroadcast.length)] as any;

    const testNotif: NotificationLog = {
      id: `notif-${Date.now()}`,
      acName: unit ? `${unit.brand} - ${unit.roomName}` : 'Daikin System',
      serviceTitle: activeRem.title,
      channel: chosenChannel,
      sentAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'Sent',
      message: `[Simulated ${chosenChannel}] Hello! Your "${activeRem.title}" for AC in ${unit?.roomName || 'Master Bed'} is due on ${activeRem.nextDueDate}. Please book a service soon.`
    };

    setNotifications([testNotif, ...notifications]);
    triggerToast(`Broadcasted immediate ${chosenChannel} reminder alert! Check dispatch logs.`);
  };

  // Service Enquiry Handlers
  const handleSubmitEnquiry = (e: React.FormEvent) => {
    e.preventDefault();

    if (!enqCustomerName) {
      triggerToast("Please provide your name.");
      return;
    }

    const generatedSrv = `SRV-${Math.floor(1000 + Math.random() * 9000)}`;
    const newEnquiry: ServiceEnquiry = {
      id: `enq-${Date.now()}`,
      serviceNumber: generatedSrv,
      customerName: enqCustomerName,
      customerPhone: enqCustomerPhone,
      customerEmail: enqCustomerEmail,
      acBrand: enqAcBrand || 'Daikin',
      acType: enqAcType,
      serialNumber: enqSerialNumber || `SN-${Math.floor(100000 + Math.random() * 900000)}`,
      enquiryType: enqType,
      description: enqDescription,
      preferredDate: enqPreferredDate,
      submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'Pending'
    };

    const updatedEnquiries = [newEnquiry, ...enquiries];
    setEnquiries(updatedEnquiries);
    triggerToast(`Enquiry submitted! Your tracking Service Ticket Number is ${generatedSrv}`);

    // Track the new enquiry immediately
    setTrackEnquiryQuery(generatedSrv);
    setTrackedEnquiry(newEnquiry);

    // Clear form
    setEnqCustomerName('');
    setEnqCustomerPhone('');
    setEnqCustomerEmail('');
    setEnqAcBrand('');
    setEnqSerialNumber('');
    setEnqDescription('');
  };

  const handleTrackEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackEnquiryQuery.trim()) {
      setTrackedEnquiry(null);
      return;
    }

    const cleanedQuery = trackEnquiryQuery.trim().toLowerCase();
    const found = enquiries.find(
      enq => enq.serviceNumber.toLowerCase() === cleanedQuery || enq.serialNumber.toLowerCase() === cleanedQuery
    );

    if (found) {
      setTrackedEnquiry(found);
      triggerToast(`Enquiry found: ${found.serviceNumber}`);
    } else {
      setTrackedEnquiry(null);
      triggerToast(`No enquiry found matching "${trackEnquiryQuery}"`);
    }
  };

  const handleUpdateEnquiryStatus = (id: string, newStatus: ServiceEnquiry['status']) => {
    const updated = enquiries.map(enq => {
      if (enq.id === id) {
        return { ...enq, status: newStatus };
      }
      return enq;
    });
    setEnquiries(updated);
    
    if (trackedEnquiry && trackedEnquiry.id === id) {
      setTrackedEnquiry({ ...trackedEnquiry, status: newStatus });
    }
    triggerToast(`Enquiry status updated to ${newStatus}`);
  };

  const handleDeleteEnquiry = (id: string) => {
    if (confirm("Are you sure you want to remove this enquiry?")) {
      const updated = enquiries.filter(enq => enq.id !== id);
      setEnquiries(updated);
      if (trackedEnquiry && trackedEnquiry.id === id) {
        setTrackedEnquiry(null);
      }
      triggerToast("Enquiry deleted successfully.");
    }
  };

  const handleSelectRegisteredAC = (acId: string) => {
    if (!acId) return;
    const ac = acUnits.find(u => u.id === acId);
    if (ac) {
      setEnqAcBrand(ac.brand);
      setEnqAcType(ac.acType);
      setEnqSerialNumber(ac.serialNumber);
      triggerToast(`Autofilled with AC details from ${ac.roomName}!`);
    }
  };

  // Calculate day cells for the Calendar View (June 2026)
  const calendarCells = React.useMemo(() => {
    // June 2026 starts on Monday (1)
    // 30 days in June
    const totalDays = 30;
    const startOffset = 1; // 1 empty slot for Sunday if starting on Monday
    const cells = [];

    // Empty slots at start
    for (let i = 0; i < startOffset; i++) {
      cells.push({ day: 0, isCurrentMonth: false });
    }

    // Days of month
    for (let d = 1; d <= totalDays; d++) {
      const dateStr = `2026-06-${d < 10 ? '0' + d : d}`;
      
      // Find reminders matching this exact due date
      const daysReminders = reminders.filter(r => r.nextDueDate === dateStr && acUnits.some(ac => ac.id === r.acId));
      
      // Find completed services on this date
      const daysLogs = logs.filter(l => l.serviceDate === dateStr && acUnits.some(ac => ac.id === l.acId));

      cells.push({
        day: d,
        isCurrentMonth: true,
        dateStr,
        reminders: daysReminders,
        logs: daysLogs
      });
    }

    return cells;
  }, [reminders, logs, acUnits]);

  return (
    <div className="bg-white text-slate-900 rounded-[2rem] border border-slate-100 shadow-xl p-6 md:p-8 flex flex-col h-[780px] overflow-hidden" id="app-prototype-container">
      {/* Toast Alert overlay */}
      {toastMessage && (
        <div className="absolute top-24 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-3 rounded-xl shadow-lg border border-blue-500 flex items-center gap-2.5 z-50 text-xs font-semibold animate-bounce">
          <Sparkles className="h-4 w-4" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-5 mb-5 gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Sandbox Prototype</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight font-display text-slate-900 mt-1">AC Maintenance Center</h1>
          <p className="text-xs text-slate-500">Manage cooling units, view smart intervals, and check log audits</p>
        </div>

        {/* Action Button & Location filter combo */}
        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5">
            <Filter className="h-3.5 w-3.5 text-slate-500" />
            <select
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="bg-transparent border-none text-xs font-medium text-slate-700 focus:outline-none cursor-pointer"
              id="location-filter-dropdown"
            >
              {locationsList.map(loc => (
                <option key={loc} value={loc} className="bg-white text-slate-700 text-xs">
                  {loc === 'All' ? 'All Locations' : loc}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => { resetForm(); setShowAddModal(true); }}
            id="register-new-ac-btn"
            className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-3.5 py-2 rounded-xl transition-all shadow-md shadow-blue-500/10 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Add Unit</span>
          </button>
        </div>
      </div>

      {/* Personas Quick Selector */}
      <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3 mb-5">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <UserCheck className="h-3.5 w-3.5 text-blue-600" />
            <span className="text-[11px] font-semibold text-slate-700">Target User Personas (Emulate Workflows)</span>
          </div>
          {emulatedPersona && (
            <button 
              onClick={handleResetEmulation}
              className="text-[10px] text-blue-600 hover:underline flex items-center gap-0.5 cursor-pointer"
            >
              Reset to General View
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {PERSONAS.map(p => {
            const isEmulated = emulatedPersona?.id === p.id;
            return (
              <button
                key={p.id}
                onClick={() => handleEmulatePersona(p)}
                className={`flex items-center gap-2 px-2.5 py-1.5 rounded-xl border text-left transition-all cursor-pointer ${
                  isEmulated 
                    ? 'bg-blue-50 border-blue-200 text-blue-700 shadow-xs' 
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                <img src={p.avatar} alt={p.name} className="h-4 w-4 rounded-full object-cover shrink-0" referrerpolicy="no-referrer" />
                <div className="min-w-0">
                  <p className="text-[10px] font-bold truncate leading-none">{p.name}</p>
                  <p className="text-[8px] text-slate-500 leading-none mt-0.5">{p.role}</p>
                </div>
              </button>
            );
          })}
        </div>
        {emulatedPersona && (
          <div className="mt-2.5 p-2 bg-blue-50/50 border border-blue-100 rounded-xl flex items-start gap-2 text-[10px] text-blue-700">
            <Sparkles className="h-3.5 w-3.5 shrink-0 mt-0.5 text-blue-600" />
            <div>
              <span className="font-bold">Active Persona Context:</span> "{emulatedPersona.quote}" 
              <span className="font-semibold block mt-1">Highlighted Pain Point Resolved: </span>
              {emulatedPersona.painPoints[0]}
            </div>
          </div>
        )}
      </div>

      {/* Main Tab Navigation */}
      <div className="flex border-b border-slate-100 gap-1 mb-5 overflow-x-auto pb-1 shrink-0">
        {[
          { id: 'overview', label: 'Dashboard Grid', icon: Layers },
          { id: 'reminders', label: 'Smart Reminders', icon: AlertCircle },
          { id: 'calendar', label: 'Maintenance Calendar', icon: CalendarIcon },
          { id: 'history', label: 'Service History', icon: FileText },
          { id: 'notifications', label: 'Notification Center', icon: Bell },
          { id: 'enquiry', label: 'Service Enquiry', icon: ClipboardList },
          { id: 'admin', label: 'Admin Panel', icon: Wrench }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              id={`tab-btn-${tab.id}`}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl transition-all shrink-0 cursor-pointer ${
                isActive 
                  ? 'bg-slate-100 text-slate-900 border border-slate-200' 
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      <div className="flex-1 overflow-y-auto pr-1">
        
        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stats row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Registered ACs', value: stats.totalUnits, color: 'text-blue-600', bg: 'bg-blue-50/40 border-blue-100' },
                { label: 'Overdue Tasks', value: stats.overdue, color: 'text-rose-600 animate-pulse', bg: 'bg-rose-50/40 border-rose-100' },
                { label: 'Due Soon', value: stats.dueSoon, color: 'text-amber-600', bg: 'bg-amber-50/40 border-amber-100' },
                { label: 'Next service due', value: stats.nextScheduled, color: 'text-emerald-600', bg: 'bg-emerald-50/40 border-emerald-100', isDate: true }
              ].map((stat, idx) => (
                <div key={idx} className={`p-3.5 rounded-2xl border ${stat.bg} flex flex-col justify-between`}>
                  <span className="text-[10px] text-slate-500 font-medium">{stat.label}</span>
                  <span className={`text-lg font-bold font-display ${stat.color} mt-1`}>
                    {stat.isDate && stat.value !== 'None' ? new Date(stat.value).toLocaleDateString(undefined, {month: 'short', day: 'numeric'}) : stat.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Quick alert bar if overdue exists */}
            {stats.overdue > 0 && (
              <div className="p-3 bg-rose-50 border border-rose-100 rounded-2xl flex items-center gap-2.5 text-xs text-rose-700">
                <AlertTriangle className="h-4 w-4 text-rose-600 shrink-0" />
                <span>You have <strong>{stats.overdue} overdue HVAC tasks</strong> causing energy wastage. Complete filter washes to restore coefficient of performance!</span>
              </div>
            )}

            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search ACs by brand, room, serial number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-400"
              />
            </div>

            {/* Grid of ACs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredAcUnits.map(ac => {
                // Find reminders for this AC
                const acReminders = reminders.filter(r => r.acId === ac.id);
                const hasOverdue = acReminders.some(r => r.status === 'Overdue');
                
                return (
                  <div key={ac.id} className="bg-white border border-slate-100 hover:border-slate-200 shadow-sm hover:shadow-md rounded-2xl p-4 transition-all flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[9px] font-semibold bg-slate-50 text-slate-600 border border-slate-100">
                            {ac.acType}
                          </span>
                          <h3 className="text-sm font-bold text-slate-900 mt-1.5">{ac.brand} {ac.modelNumber}</h3>
                          <div className="flex items-center gap-1.5 text-[10px] text-slate-500 mt-1">
                            <MapPin className="h-3 w-3 text-blue-500" />
                            <span>{ac.roomName} • {ac.location}</span>
                          </div>
                        </div>

                        {hasOverdue ? (
                          <span className="flex items-center gap-1 text-[10px] text-rose-600 bg-rose-50 border border-rose-100 px-2 py-0.5 rounded-lg font-bold animate-pulse">
                            <AlertCircle className="h-3 w-3" />
                            <span>Overdue</span>
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-[10px] text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-lg font-medium">
                            <CheckCircle2 className="h-3 w-3" />
                            <span>Healthy</span>
                          </span>
                        )}
                      </div>

                      {/* technical parameters for tech emulation */}
                      {(emulatedPersona?.role === 'HVAC Technician' || emulatedPersona?.role === 'Admin') && (
                        <div className="mt-3 p-2 bg-slate-50 rounded-xl border border-slate-100 flex flex-col gap-1 text-[9px] font-mono text-slate-500">
                          <p><span className="text-blue-600 font-semibold">Serial No:</span> {ac.serialNumber}</p>
                          <p><span className="text-blue-600 font-semibold">Capacity:</span> {ac.capacity} Ton</p>
                          <p><span className="text-blue-600 font-semibold">Warranty:</span> {ac.warrantyExpiryDate} (Expiring)</p>
                        </div>
                      )}
                    </div>

                    <div className="border-t border-slate-100 pt-3 flex items-center justify-between mt-auto">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setShowDetailModal(ac)}
                          className="text-[10px] text-blue-600 hover:underline flex items-center gap-0.5 cursor-pointer font-medium"
                        >
                          <Info className="h-3 w-3" />
                          <span>Specs</span>
                        </button>
                        <button
                          onClick={() => startEditAC(ac)}
                          className="text-[10px] text-slate-500 hover:text-slate-800 flex items-center gap-0.5 cursor-pointer font-medium"
                        >
                          <Edit3 className="h-3 w-3" />
                          <span>Edit</span>
                        </button>
                      </div>

                      <button
                        onClick={() => handleDeleteAC(ac.id, `${ac.brand} (${ac.roomName})`)}
                        className="text-slate-400 hover:text-rose-600 p-1 rounded-lg hover:bg-slate-50 transition-all cursor-pointer"
                        title="De-register Unit"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}

              {filteredAcUnits.length === 0 && (
                <div className="col-span-full py-12 border-2 border-dashed border-slate-200 rounded-3xl text-center">
                  <SlidersHorizontal className="h-8 w-8 text-slate-400 mx-auto mb-3" />
                  <h3 className="text-sm font-semibold text-slate-700">No air conditioners registered yet</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">Click "Add Unit" or change your persona filter to create inventory.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: REMINDERS */}
        {activeTab === 'reminders' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-500">Active Schedules & Reminders</span>
              <span className="text-[10px] font-mono text-slate-400">Auto-generated based on manufacturing limits</span>
            </div>

            <div className="space-y-3">
              {reminders
                .filter(r => acUnits.some(ac => ac.id === r.acId && (locationFilter === 'All' || ac.location === locationFilter)))
                .map(r => {
                  const unit = acUnits.find(ac => ac.id === r.acId);
                  const isOverdue = r.status === 'Overdue';
                  const isDueSoon = r.status === 'Due Soon';

                  return (
                    <div 
                      key={r.id} 
                      className={`bg-white border rounded-2xl p-4 shadow-sm transition-all ${
                        isOverdue 
                          ? 'border-rose-200 bg-rose-50/20' 
                          : isDueSoon 
                            ? 'border-amber-200 bg-amber-50/20' 
                            : 'border-slate-100 hover:border-slate-200'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className={`h-2 w-2 rounded-full ${
                              isOverdue ? 'bg-rose-500' : isDueSoon ? 'bg-amber-500' : 'bg-emerald-500'
                            }`}></span>
                            <h4 className="text-sm font-bold text-slate-900">{r.title}</h4>
                            <span className="text-[9px] px-1.5 py-0.2 rounded-md bg-slate-50 text-slate-500 border border-slate-100 font-mono">
                              {r.intervalDays} Days
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 mt-1">
                            AC Unit: <strong className="text-slate-800">{unit?.brand} ({unit?.roomName})</strong>
                          </p>
                          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-[10px] text-slate-500">
                            <p>Last Done: {r.lastCompletedDate || 'Never'}</p>
                            <p className={isOverdue ? 'text-rose-600 font-semibold' : isDueSoon ? 'text-amber-600' : 'text-slate-500'}>
                              Next Due: {r.nextDueDate}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 self-start sm:self-auto">
                          {/* Custom interval modifier */}
                          <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-xl p-1">
                            <Sliders className="h-3 w-3 text-slate-400 ml-1" />
                            <input
                              type="number"
                              value={r.intervalDays}
                              onChange={(e) => {
                                const days = Number(e.target.value) || 30;
                                const updated = reminders.map(item => {
                                  if (item.id === r.id) {
                                    const next = calculateDueDate(item.lastCompletedDate, days);
                                    // Determine status
                                    const today = new Date('2026-06-29');
                                    const nextDate = new Date(next);
                                    const status = nextDate < today ? 'Overdue' : (nextDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24) <= 7 ? 'Due Soon' : 'Good';
                                    return { ...item, intervalDays: days, nextDueDate: next, status };
                                  }
                                  return item;
                                });
                                setReminders(updated);
                              }}
                              className="w-12 bg-transparent text-center text-xs font-semibold text-slate-700 focus:outline-none"
                              title="Customize trigger days interval"
                              min="1"
                            />
                            <span className="text-[9px] text-slate-400 mr-1.5">Days</span>
                          </div>

                          <button
                            onClick={() => handleOpenCompleteModal(r)}
                            className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1 transition-all cursor-pointer shadow-xs"
                          >
                            <Check className="h-3.5 w-3.5" />
                            <span>Done</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* TAB 3: CALENDAR */}
        {activeTab === 'calendar' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4 text-blue-600" />
                <span className="text-xs font-semibold text-slate-700">HVAC Schedule Calendar</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-800 font-display">June 2026</span>
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-4 overflow-hidden">
              <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 border-b border-slate-200 pb-2">
                <div>Sun</div>
                <div>Mon</div>
                <div>Tue</div>
                <div>Wed</div>
                <div>Thu</div>
                <div>Fri</div>
                <div>Sat</div>
              </div>

              <div className="grid grid-cols-7 gap-1.5">
                {calendarCells.map((cell, idx) => {
                  const hasDue = cell.reminders && cell.reminders.length > 0;
                  const hasComp = cell.logs && cell.logs.length > 0;
                  const isCurrent = cell.dateStr === '2026-06-29';

                  return (
                    <div 
                      key={idx} 
                      className={`min-h-[75px] p-1.5 rounded-xl flex flex-col justify-between text-left transition-all ${
                        cell.isCurrentMonth 
                          ? isCurrent 
                            ? 'bg-blue-50 border border-blue-500 text-blue-900 shadow-xs' 
                            : 'bg-white border border-slate-150/80 hover:border-slate-300 hover:shadow-xs' 
                          : 'bg-slate-100/50 text-slate-400 pointer-events-none'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className={`text-[10px] font-semibold ${
                          cell.isCurrentMonth 
                            ? isCurrent 
                              ? 'text-blue-600 font-bold' 
                              : 'text-slate-500' 
                            : 'text-slate-300'
                        }`}>
                          {cell.day !== 0 ? cell.day : ''}
                        </span>
                        {isCurrent && (
                          <span className="text-[7px] font-bold text-blue-600 uppercase tracking-widest">Today</span>
                        )}
                      </div>

                      {cell.isCurrentMonth && (
                        <div className="space-y-1 mt-1">
                          {cell.reminders?.map(rem => (
                            <button
                              key={rem.id}
                              onClick={() => handleOpenCompleteModal(rem)}
                              className={`w-full block text-left text-[7px] truncate px-1 rounded-md leading-relaxed cursor-pointer ${
                                rem.status === 'Overdue' 
                                  ? 'bg-rose-100 text-rose-700 border border-rose-200/50 font-medium' 
                                  : 'bg-amber-100 text-amber-700 border border-amber-200/50 font-medium'
                              }`}
                              title={`${rem.title} due! Click to mark complete`}
                            >
                              ⚠️ {rem.title.split(' ')[0]}
                            </button>
                          ))}
                          {cell.logs?.map(log => (
                            <div 
                              key={log.id} 
                              className="text-[7px] truncate px-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-100 font-medium"
                              title={`${log.serviceType} done by ${log.technicianName}`}
                            >
                              ✓ {log.serviceType.split(' ')[0]}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Calendar Legend */}
            <div className="flex flex-wrap gap-4 text-[10px] text-slate-500 mt-2 px-1">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-rose-500"></span>
                <span>Overdue Reminder</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-amber-500"></span>
                <span>Due Soon Reminder</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                <span>Completed Event</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 border border-blue-500 rounded-sm"></span>
                <span>Selected Date (Today)</span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: SERVICE HISTORY */}
        {activeTab === 'history' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-500">Archived Service Logs & Ledger</span>
              <button
                onClick={() => {
                  triggerToast('Simulated CSV summary exported successfully!');
                }}
                className="text-[10px] text-blue-600 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Download className="h-3 w-3" />
                <span>Export Audit CSV</span>
              </button>
            </div>

            <div className="space-y-3">
              {logs
                .filter(l => acUnits.some(ac => ac.id === l.acId && (locationFilter === 'All' || ac.location === locationFilter)))
                .map(log => {
                  const unit = acUnits.find(ac => ac.id === log.acId);
                  return (
                    <div key={log.id} className="bg-white border border-slate-100 rounded-2xl p-4 hover:border-slate-200 transition-colors shadow-xs">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="inline-flex items-center px-1.5 py-0.2 rounded text-[8px] font-mono bg-emerald-50 text-emerald-700 border border-emerald-100">
                              Success Check
                            </span>
                            <h4 className="text-xs font-bold text-slate-900">{log.serviceType}</h4>
                          </div>
                          <p className="text-xs text-slate-600 mt-1">
                            Unit: <strong className="text-slate-800">{unit?.brand} ({unit?.roomName})</strong>
                          </p>
                          <p className="text-xs text-slate-500 mt-2 italic">
                            "{log.notes}"
                          </p>
                          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-[10px] text-slate-500">
                            <p>Date: <strong className="text-slate-700">{log.serviceDate}</strong></p>
                            <p>Technician: <strong className="text-slate-700">{log.technicianName}</strong></p>
                            {log.invoiceFileName && (
                              <p className="text-blue-600 flex items-center gap-0.5">
                                <FileText className="h-3 w-3" />
                                <span className="hover:underline cursor-pointer">{log.invoiceFileName}</span>
                              </p>
                            )}
                          </div>
                        </div>

                        <span className="text-sm font-bold text-emerald-600 font-mono">
                          ₹{log.cost.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  );
                })}

              {logs.length === 0 && (
                <div className="py-12 border border-dashed border-slate-200 rounded-3xl text-center">
                  <FileText className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                  <p className="text-xs text-slate-400">No logs found in this context</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 5: NOTIFICATIONS */}
        {activeTab === 'notifications' && (
          <div className="space-y-6">
            {/* Preferences */}
            <div className="bg-white border border-slate-100 shadow-sm rounded-3xl p-5">
              <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-blue-600" />
                <span>Multi-Channel Alerts Configuration</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Channels */}
                <div>
                  <h4 className="text-xs font-semibold text-slate-500 mb-3 border-b border-slate-100 pb-1">Channels Toggle</h4>
                  <div className="space-y-2">
                    {Object.entries(notifChannels).map(([name, val]) => (
                      <label key={name} className="flex items-center justify-between text-xs cursor-pointer select-none">
                        <span className="text-slate-700">{name} Notifications</span>
                        <input
                          type="checkbox"
                          checked={val}
                          onChange={() => {
                            setNotifChannels({ ...notifChannels, [name]: !val });
                            triggerToast(`Preference updated: ${name} channels adjusted.`);
                          }}
                          className="h-4 w-4 accent-blue-600 rounded border-slate-200 bg-white focus:ring-0 cursor-pointer"
                        />
                      </label>
                    ))}
                  </div>
                </div>

                {/* Offsets */}
                <div>
                  <h4 className="text-xs font-semibold text-slate-500 mb-3 border-b border-slate-100 pb-1">Timing Alerts</h4>
                  <div className="space-y-2">
                    {Object.entries(notifOffsets).map(([name, val]) => (
                      <label key={name} className="flex items-center justify-between text-xs cursor-pointer select-none">
                        <span className="text-slate-700">{name}</span>
                        <input
                          type="checkbox"
                          checked={val}
                          onChange={() => {
                            setNotifOffsets({ ...notifOffsets, [name]: !val });
                            triggerToast(`Timing set: ${name} is ${!val ? 'activated' : 'deactivated'}.`);
                          }}
                          className="h-4 w-4 accent-blue-600 rounded border-slate-200 bg-white focus:ring-0 cursor-pointer"
                        />
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Broadcast Trigger button */}
              <div className="mt-5 pt-4 border-t border-slate-100 flex justify-between items-center">
                <span className="text-[10px] text-slate-400">Need immediate alert dispatch testing?</span>
                <button
                  onClick={handleImmediateBroadcast}
                  className="bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs px-3.5 py-1.5 rounded-xl transition-all font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Broadcast Test Reminders</span>
                </button>
              </div>
            </div>

            {/* Logs */}
            <div className="space-y-3">
              <span className="text-xs font-semibold text-slate-500">Notification Delivery Audit Log</span>
              
              <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
                {notifications.map(notif => (
                  <div key={notif.id} className="bg-white border border-slate-100 rounded-2xl p-3.5 text-xs flex justify-between gap-3 items-start shadow-xs">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-1.5 py-0.2 rounded-md bg-slate-50 text-[9px] font-mono font-medium text-blue-600 border border-slate-100">
                          {notif.channel}
                        </span>
                        <span className="text-[10px] text-slate-400">{notif.sentAt}</span>
                      </div>
                      <p className="text-slate-700">{notif.message}</p>
                    </div>

                    <span className="shrink-0 text-[10px] text-emerald-600 font-bold bg-emerald-50 border border-emerald-100 px-1.5 py-0.2 rounded">
                      ✓ Delivered
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: ADMIN PANEL */}
        {activeTab === 'admin' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Baseline Template Editor */}
              <div className="bg-white border border-slate-100 shadow-sm rounded-3xl p-5">
                <h3 className="text-xs font-bold text-slate-800 mb-4 uppercase tracking-wider font-mono">Systemic Reminder Baseline Templates</h3>
                
                <div className="space-y-3">
                  {Object.entries(systemIntervals).map(([category, days]) => (
                    <div key={category} className="flex justify-between items-center text-xs">
                      <span className="text-slate-600">{category} Default</span>
                      <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-xl">
                        <input
                          type="number"
                          value={days}
                          onChange={(e) => {
                            const val = Number(e.target.value) || 30;
                            setSystemIntervals({ ...systemIntervals, [category]: val });
                          }}
                          className="w-10 bg-transparent text-center font-bold text-slate-700 focus:outline-none"
                        />
                        <span className="text-[10px] text-slate-400 font-medium">Days</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 text-[10px] text-slate-500 leading-relaxed">
                  Modifying templates adjusts baseline triggers for newly registered climate control systems. Keep R32 refrigerant parameters at 180 days defaults.
                </div>
              </div>

              {/* Service Provider Directory */}
              <div className="bg-white border border-slate-100 shadow-sm rounded-3xl p-5">
                <h3 className="text-xs font-bold text-slate-800 mb-4 uppercase tracking-wider font-mono">Verified HVAC Support Services</h3>
                
                <div className="space-y-4">
                  {[
                    { name: 'Apex Coolers Ltd.', phone: '+1 (555) 982-1200', rating: '4.8 ★', region: 'Downtown/Commercial' },
                    { name: 'ProHVAC Systems', phone: '+1 (555) 304-4512', rating: '4.9 ★', region: 'Industrial/HQ' },
                    { name: 'QuickFix HVAC', phone: '+1 (555) 219-9081', rating: '4.6 ★', region: 'Residential' }
                  ].map((prov, i) => (
                    <div key={i} className="flex justify-between items-center text-xs border-b border-slate-100 pb-3 last:border-b-0 last:pb-0">
                      <div>
                        <p className="font-bold text-slate-800">{prov.name}</p>
                        <p className="text-[10px] text-slate-500 mt-0.5">{prov.region} • {prov.rating}</p>
                      </div>
                      
                      <button
                        onClick={() => triggerToast(`Simulated dispatch phone call dialed to ${prov.name}`)}
                        className="bg-slate-50 hover:bg-slate-100 text-[10px] font-bold px-2.5 py-1 rounded-xl border border-slate-200 flex items-center gap-1 cursor-pointer text-slate-700"
                      >
                        <PhoneCall className="h-3 w-3 text-blue-600" />
                        <span>Call Service</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Metrics Analytics Charts Mock */}
            <div className="bg-white border border-slate-100 shadow-sm rounded-3xl p-5">
              <h3 className="text-xs font-bold text-slate-800 mb-4 uppercase tracking-wider font-mono">Product Systemic Success KPIs</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { label: 'Completion Rate', value: '94%', sub: '+3% compliance', pct: 94, barColor: 'bg-emerald-500' },
                  { label: 'Average Response Time', value: '4.2 Hrs', sub: 'From threshold alarm', pct: 75, barColor: 'bg-blue-500' },
                  { label: 'Active Retention Rate', value: '89.6%', sub: 'Weekly subscriber retention', pct: 90, barColor: 'bg-violet-500' }
                ].map((kpi, index) => (
                  <div key={index} className="bg-slate-50 border border-slate-100 p-4 rounded-2xl">
                    <p className="text-[10px] text-slate-500 font-medium">{kpi.label}</p>
                    <p className="text-lg font-bold text-slate-800 font-display mt-1">{kpi.value}</p>
                    <p className="text-[9px] text-slate-400 mt-0.5">{kpi.sub}</p>
                    
                    {/* Visual custom bar chart */}
                    <div className="w-full bg-slate-200 h-1.5 rounded-full mt-3 overflow-hidden">
                      <div className={`${kpi.barColor} h-full rounded-full`} style={{ width: `${kpi.pct}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: SERVICE ENQUIRY */}
        {activeTab === 'enquiry' && (
          <div className="space-y-6 animate-fade-in">
            
            {/* Header intro card */}
            <div className="bg-slate-900 text-white rounded-3xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-1/3 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl"></div>
              
              <div className="relative z-10 max-w-xl">
                <span className="bg-blue-500/20 text-blue-300 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Customer Support Desk
                </span>
                <h2 className="text-xl font-bold font-display mt-2">AC Service Enquiry & Live Tracking</h2>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  Submit detailed repair queries or maintenance tickets. Enter your existing Service/Ticket Number or AC Serial Number to track real-time resolution pipelines.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Side: Live Tracker & Registered AC Shortcuts */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Tracker Card */}
                <div id="enquiry-tracker" className="bg-white border border-slate-100 shadow-sm rounded-3xl p-5">
                  <h3 className="text-xs font-bold text-slate-800 mb-3.5 uppercase tracking-wider font-mono flex items-center gap-1.5">
                    <Search className="h-4 w-4 text-blue-600" />
                    <span>Track Enquiry Status</span>
                  </h3>

                  <form onSubmit={handleTrackEnquiry} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Enter Ticket (e.g. SRV-8291) or Serial No."
                      value={trackEnquiryQuery}
                      onChange={(e) => setTrackEnquiryQuery(e.target.value)}
                      className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-800"
                    />
                    <button
                      type="submit"
                      className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all cursor-pointer"
                    >
                      Track
                    </button>
                  </form>

                  {/* Tracking Results Area */}
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    {trackedEnquiry ? (
                      <div className="space-y-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md font-mono">
                              {trackedEnquiry.serviceNumber}
                            </span>
                            <h4 className="font-bold text-slate-800 text-sm mt-1">{trackedEnquiry.customerName}</h4>
                            <p className="text-[10px] text-slate-500 font-mono mt-0.5">{trackedEnquiry.serialNumber}</p>
                          </div>

                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            trackedEnquiry.status === 'Pending' 
                              ? 'bg-amber-50 text-amber-600 border border-amber-100' 
                              : trackedEnquiry.status === 'Assigned'
                              ? 'bg-blue-50 text-blue-600 border border-blue-100'
                              : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                          }`}>
                            {trackedEnquiry.status}
                          </span>
                        </div>

                        {/* Interactive Status Pipeline */}
                        <div className="bg-slate-50 border border-slate-100 p-3 rounded-2xl">
                          <p className="text-[9px] text-slate-400 uppercase font-bold tracking-wider mb-2.5 font-mono">Resolution Stepper</p>
                          
                          <div className="relative pl-5 border-l border-slate-200 space-y-4">
                            {/* Step 1: Pending */}
                            <div className="relative">
                              <span className={`absolute -left-[25px] top-0.5 h-2.5 w-2.5 rounded-full ring-4 ring-white ${
                                ['Pending', 'Assigned', 'Resolved'].includes(trackedEnquiry.status) ? 'bg-amber-500' : 'bg-slate-200'
                              }`} />
                              <div className="text-[11px]">
                                <p className="font-bold text-slate-700">Ticket Logged (Pending Action)</p>
                                <p className="text-[9px] text-slate-500 mt-0.5">Submitted: {trackedEnquiry.submittedAt}</p>
                              </div>
                            </div>

                            {/* Step 2: Assigned */}
                            <div className="relative">
                              <span className={`absolute -left-[25px] top-0.5 h-2.5 w-2.5 rounded-full ring-4 ring-white ${
                                ['Assigned', 'Resolved'].includes(trackedEnquiry.status) ? 'bg-blue-500 animate-pulse' : 'bg-slate-200'
                              }`} />
                              <div className="text-[11px]">
                                <p className="font-bold text-slate-700">Technician Assigned</p>
                                <p className="text-[9px] text-slate-500 mt-0.5">Preferred Date: {trackedEnquiry.preferredDate}</p>
                              </div>
                            </div>

                            {/* Step 3: Resolved */}
                            <div className="relative">
                              <span className={`absolute -left-[25px] top-0.5 h-2.5 w-2.5 rounded-full ring-4 ring-white ${
                                trackedEnquiry.status === 'Resolved' ? 'bg-emerald-500' : 'bg-slate-200'
                              }`} />
                              <div className="text-[11px]">
                                <p className="font-bold text-slate-700">Enquiry Resolved</p>
                                <p className="text-[9px] text-slate-500 mt-0.5">System status verified as fully functional.</p>
                              </div>
                            </div>
                          </div>

                          {/* Quick Interactive status switch for demonstration */}
                          <div className="mt-4 pt-3 border-t border-slate-200 flex flex-wrap gap-1.5 items-center justify-between">
                            <span className="text-[9px] text-slate-500 font-medium">Simulate status:</span>
                            <div className="flex gap-1">
                              {(['Pending', 'Assigned', 'Resolved'] as const).map(st => (
                                <button
                                  key={st}
                                  onClick={() => handleUpdateEnquiryStatus(trackedEnquiry.id, st)}
                                  className={`text-[8px] font-bold px-1.5 py-0.5 rounded-md cursor-pointer transition-all ${
                                    trackedEnquiry.status === st
                                      ? 'bg-slate-900 text-white'
                                      : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                                  }`}
                                >
                                  {st}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Details Block */}
                        <div className="text-xs text-slate-600 space-y-1 bg-slate-50/50 p-3 rounded-2xl border border-slate-100">
                          <p><strong className="text-slate-800">Issue Category:</strong> {trackedEnquiry.enquiryType}</p>
                          <p><strong className="text-slate-800">AC Details:</strong> {trackedEnquiry.acBrand} ({trackedEnquiry.acType})</p>
                          <p><strong className="text-slate-800">Description:</strong> "{trackedEnquiry.description}"</p>
                          <p><strong className="text-slate-800">Contact:</strong> {trackedEnquiry.customerPhone} | {trackedEnquiry.customerEmail}</p>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-6 text-slate-400 text-xs">
                        <AlertCircle className="h-6 w-6 mx-auto text-slate-300 mb-1.5" />
                        <p className="font-medium text-slate-500">No enquiry currently tracked</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">Enter a service number or submit a query to view live status.</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Autofill helper shortcut card */}
                <div className="bg-white border border-slate-100 shadow-sm rounded-3xl p-5">
                  <h3 className="text-xs font-bold text-slate-800 mb-3 uppercase tracking-wider font-mono flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    <span>Your Registered Systems</span>
                  </h3>
                  <p className="text-[10px] text-slate-500 mb-3.5 leading-relaxed">
                    Click any registered AC unit to instantly pre-populate the enquiry form with brand, type, and serial parameters.
                  </p>

                  <div className="space-y-2 max-h-[175px] overflow-y-auto pr-1">
                    {acUnits.map(ac => (
                      <button
                        key={ac.id}
                        type="button"
                        onClick={() => handleSelectRegisteredAC(ac.id)}
                        className="w-full flex justify-between items-center text-left text-xs bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl p-2.5 transition-all cursor-pointer group"
                      >
                        <div className="min-w-0">
                          <p className="font-bold text-slate-800 truncate group-hover:text-blue-600 transition-colors">{ac.brand} ({ac.roomName})</p>
                          <p className="text-[9px] text-slate-400 truncate mt-0.5">Serial: {ac.serialNumber}</p>
                        </div>
                        <ChevronRight className="h-3.5 w-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform shrink-0 ml-1" />
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              {/* Right Side: Form */}
              <div className="lg:col-span-7">
                <div className="bg-white border border-slate-100 shadow-sm rounded-3xl p-5">
                  <h3 className="text-xs font-bold text-slate-800 mb-4 uppercase tracking-wider font-mono flex items-center gap-1.5">
                    <ClipboardList className="h-4 w-4 text-blue-600" />
                    <span>Service Enquiry Submission Form</span>
                  </h3>

                  <form onSubmit={handleSubmitEnquiry} className="space-y-4 text-xs text-slate-600">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-slate-500 mb-1 font-medium">Customer Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Ramesh Kumar"
                          value={enqCustomerName}
                          onChange={(e) => setEnqCustomerName(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-500 mb-1 font-medium">Preferred Service Date *</label>
                        <input
                          type="date"
                          required
                          value={enqPreferredDate}
                          onChange={(e) => setEnqPreferredDate(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none cursor-pointer"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-slate-500 mb-1 font-medium">Phone Number *</label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. +91 98765 43210"
                          value={enqCustomerPhone}
                          onChange={(e) => setEnqCustomerPhone(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-500 mb-1 font-medium">Email Address</label>
                        <input
                          type="email"
                          placeholder="e.g. customer@gmail.com"
                          value={enqCustomerEmail}
                          onChange={(e) => setEnqCustomerEmail(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </div>
                    </div>

                    <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 space-y-3">
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider font-mono">AC Equipment Details</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-slate-500 mb-1 font-medium">AC Brand</label>
                          <input
                            type="text"
                            placeholder="e.g. Daikin, Lloyd"
                            value={enqAcBrand}
                            onChange={(e) => setEnqAcBrand(e.target.value)}
                            className="w-full bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-slate-800 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-slate-500 mb-1 font-medium">AC Type</label>
                          <select
                            value={enqAcType}
                            onChange={(e) => setEnqAcType(e.target.value)}
                            className="w-full bg-white border border-slate-200 rounded-xl px-2 py-1.5 text-slate-800 focus:outline-none cursor-pointer"
                          >
                            <option value="Split">Split</option>
                            <option value="Window">Window</option>
                            <option value="Cassette">Cassette</option>
                            <option value="Tower">Tower</option>
                            <option value="Portable">Portable</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-slate-500 mb-1 font-medium">AC Serial / Service No.</label>
                          <input
                            type="text"
                            placeholder="e.g. DKN-987216-A"
                            value={enqSerialNumber}
                            onChange={(e) => setEnqSerialNumber(e.target.value)}
                            className="w-full bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-slate-800 focus:outline-none font-mono"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                      <div>
                        <label className="block text-slate-500 mb-1 font-medium">Issue / Complaint Type *</label>
                        <select
                          required
                          value={enqType}
                          onChange={(e) => setEnqType(e.target.value as any)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none cursor-pointer"
                        >
                          <option value="Regular Service">Regular Service Maintenance</option>
                          <option value="Not Cooling">Not Cooling / Weak Airflow</option>
                          <option value="Water Leakage">Water Leakage / Dripping</option>
                          <option value="Strange Noise">Strange / Loud Noise</option>
                          <option value="Gas Leak / Refill">Gas Leak Check & Refill</option>
                          <option value="New Installation">New AC Installation</option>
                          <option value="Other">Other / General Support</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-slate-500 mb-1 font-medium">Detailed Issue Description *</label>
                        <textarea
                          required
                          rows={3}
                          placeholder="Please elaborate on the issue, symptoms, or any custom requests..."
                          value={enqDescription}
                          onChange={(e) => setEnqDescription(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl transition-all shadow-xs cursor-pointer text-center text-xs"
                    >
                      Submit Customer Enquiry
                    </button>
                  </form>
                </div>
              </div>

            </div>

            {/* Service Enquiry Dashboard (Administrative Ledger) */}
            <div className="bg-white border border-slate-100 shadow-sm rounded-3xl p-5">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
                <div>
                  <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider font-mono">
                    All Logged Service Enquiries (Customer Support Overview)
                  </h3>
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    Click on status buttons within rows to immediately trigger simulation workflows.
                  </p>
                </div>

                <span className="bg-slate-100 text-slate-600 border border-slate-200 text-[10px] font-mono font-bold px-2.5 py-1 rounded-xl">
                  {enquiries.length} Enquiries Total
                </span>
              </div>

              {enquiries.length === 0 ? (
                <div className="text-center py-8 text-slate-400">
                  <ClipboardList className="h-8 w-8 mx-auto text-slate-300 mb-2" />
                  <p className="text-xs font-medium text-slate-500">No enquiries logged yet</p>
                </div>
              ) : (
                <div className="overflow-x-auto border border-slate-100 rounded-2xl">
                  <table className="w-full text-left border-collapse text-[11px]">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 font-mono text-[9px] uppercase tracking-wider">
                        <th className="p-3">Ticket No.</th>
                        <th className="p-3">Customer</th>
                        <th className="p-3">AC Details</th>
                        <th className="p-3">Issue Category</th>
                        <th className="p-3">Preferred Date</th>
                        <th className="p-3">Status</th>
                        <th className="p-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {enquiries.map((enq) => (
                        <tr key={enq.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="p-3 font-mono font-bold text-blue-600">
                            {enq.serviceNumber}
                          </td>
                          <td className="p-3">
                            <div className="font-bold text-slate-800">{enq.customerName}</div>
                            <div className="text-[10px] text-slate-500">{enq.customerPhone}</div>
                          </td>
                          <td className="p-3">
                            <div className="font-medium">{enq.acBrand}</div>
                            <div className="text-[9px] text-slate-400 truncate max-w-[120px] font-mono">{enq.serialNumber}</div>
                          </td>
                          <td className="p-3">
                            <span className="bg-slate-100 text-slate-700 font-medium px-2 py-0.5 rounded">
                              {enq.enquiryType}
                            </span>
                            <div className="text-[10px] text-slate-400 truncate max-w-[150px] mt-0.5 italic">
                              "{enq.description}"
                            </div>
                          </td>
                          <td className="p-3 text-slate-500">
                            {enq.preferredDate}
                          </td>
                          <td className="p-3">
                            <div className="flex gap-1">
                              {(['Pending', 'Assigned', 'Resolved'] as const).map(st => (
                                <button
                                  key={st}
                                  onClick={() => handleUpdateEnquiryStatus(enq.id, st)}
                                  className={`text-[9px] font-bold px-2 py-0.5 rounded-md cursor-pointer transition-all ${
                                    enq.status === st
                                      ? st === 'Pending' ? 'bg-amber-100 text-amber-700 border border-amber-200'
                                        : st === 'Assigned' ? 'bg-blue-100 text-blue-700 border border-blue-200'
                                        : 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                                      : 'bg-slate-50 text-slate-400 border border-transparent hover:bg-slate-100 hover:text-slate-600'
                                  }`}
                                >
                                  {st}
                                </button>
                              ))}
                            </div>
                          </td>
                          <td className="p-3 text-right">
                            <div className="flex justify-end gap-1.5">
                              <button
                                onClick={() => {
                                  setTrackEnquiryQuery(enq.serviceNumber);
                                  setTrackedEnquiry(enq);
                                  const elem = document.getElementById('enquiry-tracker');
                                  if (elem) elem.scrollIntoView({ behavior: 'smooth' });
                                }}
                                className="bg-slate-100 hover:bg-slate-200 text-slate-600 p-1.5 rounded-lg transition-colors cursor-pointer"
                                title="Load in Live Tracker"
                              >
                                <Search className="h-3 w-3" />
                              </button>
                              <button
                                onClick={() => handleDeleteEnquiry(enq.id)}
                                className="bg-red-50 hover:bg-red-100 text-red-600 p-1.5 rounded-lg transition-colors cursor-pointer"
                                title="Delete Enquiry"
                              >
                                <Trash2 className="h-3 w-3" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

          </div>
        )}

      </div>

      {/* MODAL: REGISTER/EDIT AC UNIT */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white border border-slate-100 rounded-3xl p-6 w-full max-w-lg shadow-2xl overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center border-b border-slate-100 pb-4 mb-4">
              <h3 className="text-md font-bold text-slate-900 flex items-center gap-1.5">
                <Wrench className="h-4 w-4 text-blue-600" />
                <span>{editingUnit ? 'Modify AC Registration' : 'Register New AC Unit'}</span>
              </h3>
              <button 
                onClick={() => { setShowAddModal(false); resetForm(); }}
                className="text-slate-400 hover:text-slate-900 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={editingUnit ? handleUpdateAC : handleAddAC} className="space-y-4 text-xs">
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-500 mb-1 font-medium">AC Brand *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Daikin, Mitsubishi"
                    value={formBrand}
                    onChange={(e) => setFormBrand(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 mb-1 font-medium">Model Number *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. FTKF50TV16U"
                    value={formModel}
                    onChange={(e) => setFormModel(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-slate-500 mb-1 font-medium">Capacity (Ton)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formCapacity}
                    onChange={(e) => setFormCapacity(Number(e.target.value) || 1.5)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 mb-1 font-medium">AC Type</label>
                  <select
                    value={formType}
                    onChange={(e) => setFormType(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2 py-2 text-slate-800 focus:outline-none cursor-pointer"
                  >
                    <option value="Split">Split</option>
                    <option value="Window">Window</option>
                    <option value="Cassette">Cassette</option>
                    <option value="Tower">Tower</option>
                    <option value="Portable">Portable</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-500 mb-1 font-medium">Room/Area Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Living Room"
                    value={formRoomName}
                    onChange={(e) => setFormRoomName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-500 mb-1 font-medium">Serial Number</label>
                  <input
                    type="text"
                    placeholder="e.g. SN-8827A-M"
                    value={formSerial}
                    onChange={(e) => setFormSerial(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 mb-1 font-medium">Property Location Context</label>
                  <input
                    type="text"
                    placeholder="e.g. Home (Residence), Office"
                    value={formLocation}
                    onChange={(e) => setFormLocation(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-500 mb-1 text-[10px] font-medium">Purchase Date</label>
                  <input
                    type="date"
                    value={formPurchaseDate}
                    onChange={(e) => setFormPurchaseDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2 py-2 text-slate-800 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 mb-1 text-[10px] font-medium">Installation Date</label>
                  <input
                    type="date"
                    value={formInstallDate}
                    onChange={(e) => setFormInstallDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2 py-2 text-slate-800 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 mb-1 text-[10px] font-medium">Warranty Expiry</label>
                  <input
                    type="date"
                    value={formWarrantyDate}
                    onChange={(e) => setFormWarrantyDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2 py-2 text-slate-800 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-500 mb-1 font-medium">Installer Company</label>
                  <input
                    type="text"
                    placeholder="e.g. Apex Coolers"
                    value={formInstaller}
                    onChange={(e) => setFormInstaller(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 mb-1 font-medium">Assigned Service Provider</label>
                  <input
                    type="text"
                    placeholder="e.g. ProHVAC Services"
                    value={formServiceProvider}
                    onChange={(e) => setFormServiceProvider(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => { setShowAddModal(false); resetForm(); }}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-4 py-2 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  id="submit-ac-form-btn"
                  className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-4 py-2 rounded-xl cursor-pointer"
                >
                  {editingUnit ? 'Apply Modifications' : 'Register AC Inventory'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* MODAL: COMPLETE REMINDER / LOG MAINTENANCE */}
      {showCompleteModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white border border-slate-100 rounded-3xl p-6 w-full max-w-md shadow-2xl overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center border-b border-slate-100 pb-4 mb-4">
              <h3 className="text-md font-bold text-slate-900 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Log Maintenance Service</span>
              </h3>
              <button onClick={() => setShowCompleteModal(null)} className="text-slate-400 hover:text-slate-900 cursor-pointer">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-100 rounded-2xl mb-4 text-xs space-y-1">
              <p className="text-slate-500">Action: <strong className="text-slate-800">{showCompleteModal.title}</strong></p>
              <p className="text-slate-500">Interval: <strong className="text-slate-800">{showCompleteModal.intervalDays} Days Cycle</strong></p>
            </div>

            <form onSubmit={handleSaveCompletion} className="space-y-4 text-xs">
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-500 mb-1 font-medium">Completion Date *</label>
                  <input
                    type="date"
                    required
                    value={serviceDate}
                    onChange={(e) => setServiceDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 mb-1 font-medium">Service Cost (₹)</label>
                  <input
                    type="number"
                    value={serviceCost}
                    onChange={(e) => setServiceCost(Number(e.target.value) || 0)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-500 mb-1 font-medium">Technician Name (or DIY)</label>
                <input
                  type="text"
                  placeholder="e.g. Marcus Vance, or DIY (Self-Wash)"
                  value={serviceTechName}
                  onChange={(e) => setServiceTechName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-500 mb-1 font-medium">Technical Audit Notes</label>
                <textarea
                  placeholder="Describe technical actions (e.g. jet washed blower fan, measured gas pressure, flushed line)..."
                  rows={3}
                  value={serviceNotes}
                  onChange={(e) => setServiceNotes(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none"
                ></textarea>
              </div>

              {/* simulated PDF/Receipt upload */}
              <div className="border border-dashed border-slate-200 rounded-2xl p-4 text-center cursor-pointer hover:bg-slate-50/50 transition-all relative">
                <Upload className="h-6 w-6 text-slate-400 mx-auto mb-2" />
                <p className="text-[10px] text-slate-500 font-medium">
                  {uploadedInvoiceName ? `Selected: ${uploadedInvoiceName}` : 'Drag & drop invoice receipt / PDF'}
                </p>
                <input
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg"
                  onChange={simulateInvoiceUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </div>

              {/* Before/after picture upload simulations */}
              <div className="grid grid-cols-2 gap-3">
                <div className="border border-dashed border-slate-200 rounded-xl p-2.5 text-center cursor-pointer relative hover:bg-slate-50/50">
                  <span className="text-[9px] text-slate-500 block mb-1">Before photo proof</span>
                  {beforePhotoFile ? (
                    <span className="text-[8px] text-emerald-600 font-bold">✓ Attached</span>
                  ) : (
                    <span className="text-[8px] text-slate-400">Upload Image</span>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => simulatePhotoUpload(e, 'before')}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                </div>
                <div className="border border-dashed border-slate-200 rounded-xl p-2.5 text-center cursor-pointer relative hover:bg-slate-50/50">
                  <span className="text-[9px] text-slate-500 block mb-1">After photo proof</span>
                  {afterPhotoFile ? (
                    <span className="text-[8px] text-emerald-600 font-bold">✓ Attached</span>
                  ) : (
                    <span className="text-[8px] text-slate-400">Upload Image</span>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => simulatePhotoUpload(e, 'after')}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowCompleteModal(null)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-4 py-2 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  id="confirm-complete-service-btn"
                  className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-4 py-2 rounded-xl cursor-pointer"
                >
                  Save Service Record
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* MODAL: DETAIL SPECS */}
      {showDetailModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white border border-slate-100 rounded-3xl p-6 w-full max-w-sm shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <Info className="h-4 w-4 text-blue-600" />
                <span>Technical Specifications</span>
              </h3>
              <button onClick={() => setShowDetailModal(null)} className="text-slate-400 hover:text-slate-900 cursor-pointer">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between border-b border-slate-100 pb-1.5">
                <span className="text-slate-500">Brand Name</span>
                <span className="font-bold text-slate-900">{showDetailModal.brand}</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-1.5">
                <span className="text-slate-500">Model Number</span>
                <span className="font-mono text-slate-800">{showDetailModal.modelNumber}</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-1.5">
                <span className="text-slate-500">Serial Number</span>
                <span className="font-mono text-slate-600">{showDetailModal.serialNumber}</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-1.5">
                <span className="text-slate-500">Capacity Load</span>
                <span className="font-bold text-slate-900">{showDetailModal.capacity} Ton</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-1.5">
                <span className="text-slate-500">AC Installation Date</span>
                <span className="text-slate-600">{showDetailModal.installationDate}</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-1.5">
                <span className="text-slate-500">Warranty Expiration</span>
                <span className="text-slate-600">{showDetailModal.warrantyExpiryDate}</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-1.5">
                <span className="text-slate-500">Original Installer</span>
                <span className="text-slate-600">{showDetailModal.installerDetails}</span>
              </div>
              <div className="flex justify-between pb-1.5">
                <span className="text-slate-500">Service Provider</span>
                <span className="text-slate-600">{showDetailModal.serviceProvider}</span>
              </div>
            </div>

            <button
              onClick={() => setShowDetailModal(null)}
              className="mt-5 w-full bg-slate-100 hover:bg-slate-200 text-xs font-semibold py-2 rounded-xl text-slate-700 cursor-pointer"
            >
              Close Specifications
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
