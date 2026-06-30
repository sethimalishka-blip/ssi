/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface PRDSection {
  id: string;
  title: string;
  icon: string;
  content: string;
}

export const PRD_SECTIONS: PRDSection[] = [
  {
    id: 'overview',
    title: '1. Product Overview',
    icon: 'Compass',
    content: `
### 1.1 Product Vision
To become the definitive, high-reliability platform for indoor climate safety and appliance longevity. The "AC Maintenance Reminder" app transforms reactive, costly emergency HVAC repairs into a seamless, automated, and predictive preventive care cycle.

### 1.2 Business Objectives
* **Enhance Longevity**: Extend HVAC equipment lifespan by up to 40% through strict adherence to manufacture-recommended preventive care.
* **Reduce Energy Consumption**: Ensure systems operate at peak thermodynamic efficiency, reducing electricity costs by 15-25% through clean filters and proper gas pressures.
* **Cultivate Trust**: Create a unified ledger of service history that connects property owners, managers, and HVAC technicians transparently.
* **Drive Subscription Growth**: Establish a recurring SaaS pipeline with premium tier integrations for commercial administrators and property managers.

### 1.3 Problem Statement
Air conditioning units are critical infrastructure, yet their maintenance is almost entirely neglected until an expensive breakdown occurs. 
* **The "Blind Spot"**: Homeowners and business managers have no systematic memory of when filter cleaning or chemical deep-washing was last performed.
* **Data Fragmentation**: Paper warranties, invoices, and technician notes are lost over time, leading to diagnostic confusion and voided warranties.
* **Inefficient Scheduling**: Standard calendar apps lack HVAC-specific intervals, multi-device sync, and contextual service tracking.

### 1.4 Solution Overview
A multi-device, highly visual maintenance registry and active notification ledger. The app computes customized warning thresholds for individual cooling systems based on brand, type, and operating load, distributing timely warnings across Email, SMS, and WhatsApp while capturing an immutable audit log of completed services and associated expenses.

### 1.5 Target Audience & Value Proposition
* **Homeowners & Tenants**: Breathe pure air, avoid sudden high-cost compressor failures, and keep warranties valid with zero memory overhead.
* **Office & Operations Managers**: Eradicate server room downtime and maintain comfortable workplace environments.
* **Property Managers**: Protect valuable real estate portfolios, ensure tenant compliance with filter washings, and coordinate maintenance records.
* **HVAC Technicians**: Access absolute historical machine parameters to quicken diagnosis and prevent incorrect part shipments.
`
  },
  {
    id: 'personas',
    title: '2. User Personas',
    icon: 'Users',
    content: `
### 2.1 Sarah Jenkins (Homeowner)
* **Quote**: *"I want peace of mind knowing my family has clean, cool air without me having to remember the last service date."*
* **Pain Points**:
  * Forgets the last time filter was cleaned until someone sneezes.
  * Loses physical paper warranties and service invoices.
  * Struggles to calculate when an annual AC deep-clean is due.
* **Needs**: Simple automated notifications via Email and WhatsApp; A dashboard to see warranty expiration dates instantly.

### 2.2 David Carter (Office Manager)
* **Quote**: *"With 12 AC units running in our server rooms and conference halls, I need one dashboard to manage everything to avoid downtime."*
* **Pain Points**:
  * AC failure in Server Room instantly risks server crashes.
  * Hard to coordinate with multiple different HVAC service providers.
  * Manual scheduling via spreadsheets leads to missed dates.
* **Needs**: Centralized overview of all units and current statuses; Aggressive alarm reminders for critical server ACs.

### 2.3 Alex Rivera (Property Manager)
* **Quote**: *"I manage 5 properties with split AC units. Regular tenant filter maintenance prolongs compressor life, saving thousands of dollars."*
* **Pain Points**:
  * Tenants neglect filters, causing expensive compressor burnout.
  * No way to verify if tenants actually washed filters as requested.
  * Needs unified system to prove regular maintenance to landlords.
* **Needs**: Ability to categorize ACs by location and rental units; PDF report downloads to send to property owners showing upkeep.

### 2.4 Frank Martinez (HVAC Technician)
* **Quote**: *"When a customer shows me a complete service history, diagnosing compressor or gas leaks takes half the time."*
* **Pain Points**:
  * Customers have no records of when refrigerant was last charged.
  * Unable to see previous technician notes or part replacements.
  * Arrives on service calls with the wrong parts due to lack of model numbers.
* **Needs**: Clear digital registration of Brand, Model, and Serial numbers; Before & After photos and technician logs stored clearly.

### 2.5 Emily Wong (Admin)
* **Quote**: *"I monitor user activity, customize systemic interval templates, and manage regional service provider links."*
* **Pain Points**:
  * Static system templates cannot adjust for climate zones (desert vs humid).
  * High volumes of failed notification deliveries (SMS/WhatsApp).
  * Difficulty generating systemic usage metrics to report on subscriber trends.
* **Needs**: A secure control room to edit general notification templates; Logs of all delivered, failed, or pending notifications; Analytics suite showing average compliance and registered units.
`
  },
  {
    id: 'journey',
    title: '3. User Journey Map',
    icon: 'Milestone',
    content: `
### 3.1 Step 1: Sign Up / Multi-Device Sync
The user lands on the responsive portal, registering via standard Email-Password or OAuth (Google). Upon onboarding, the system prompts them to specify their role (**Homeowner**, **Property Manager**, etc.) to configure layout constraints dynamically.

### 3.2 Step 2: Asset Onboarding
The user adds their first climate asset. They input crucial details: AC Brand, Serial Number, Installation Date, and Room Name. The system instantly initializes default maintenance intervals based on the selected AC Type (e.g. Split vs Cassette).

### 3.3 Step 3: Threshold & Channel Configuration
The user inspects the smart reminders page. They customize reminder frequencies (e.g., changing filter washing from 30 to 45 days due to light winter usage) and toggle their preferred channels: SMS, Email, or WhatsApp.

### 3.4 Step 4: Active Alarm Dispatching
When a threshold is crossed (e.g., 7 days before filter cleaning is due), the background scheduler fires a multi-channel notification. If ignored, follow-up alerts are dispatched at 3 days, 1 day, and on the due date.

### 3.5 Step 5: Service Completion & Audit Capture
The user completes the maintenance (either DIY filter washing or professional technician servicing). They click "Mark Completed", inputting the service cost, technician name, notes, and dragging in the invoice PDF. The system registers the completed action, updates the history ledger, and pushes the next scheduled date out.
`
  },
  {
    id: 'features',
    title: '4. Core Features Spec',
    icon: 'Cpu',
    content: `
### 4.1 AC Asset Registration
Allow full inventory logging with standard valid fields:
* **AC Brand**: Brand selector (Daikin, Mitsubishi, Carrier, LG, etc.).
* **Model & Serial Number**: For accurate manual part cross-referencing.
* **Capacity**: Value in Tonnes (e.g., 1.0, 1.5, 2.0, 2.5).
* **AC Type**: Split, Window, Cassette, Tower, Portable.
* **Dates**: Installation Date, Purchase Date, Warranty Expiry.
* **Context**: Room Name, Geographic Location, Installer Contact, Dedicated Service Provider.

### 4.2 Smart Maintenance Scheduler
Computes next due dates automatically based on category guidelines:
1. **Filter Cleaning** (Every 30 Days) - Direct wash/vacuum of physical dust screens.
2. **Indoor Unit Deep Wash** (Every 3 Months) - High-pressure coil cleaning and disinfection.
3. **Outdoor Unit Jet Wash** (Every 6 Months) - Debris clearing from compressor coil and fan.
4. **Annual Full Service** (Every 365 Days) - Comprehensive electrical safety and structural check.
5. **Gas Pressure & Refrigerant Leak Check** (Every 6 Months) - Checking R32/R410a levels.
6. **Drain Pipe Flushing** (Every 3 Months) - Eliminating slime blockages to prevent indoor water leaks.
7. **AMC (Annual Maintenance Contract) Renewal** - Prompting leaseholders 30 days before contract expiry.

### 4.3 High-Fidelity Notification Engine
Dispatches targeted payloads based on time offsets:
* **Pre-Due Alerts**: 7 Days and 3 Days prior to prepare for bookings.
* **Immediate Alerts**: 1 Day and On Due Date for urgent execution.
* **Overdue Warnings**: Dispatched weekly until completed.
* **Supported Channels**:
  * **Email**: Rich HTML with invoice details and service provider phone buttons.
  * **WhatsApp & SMS**: Compact, highly actionable direct messages.
  * **In-App Notifications**: Alerts in the Dashboard notification tray.

### 4.4 Immutable Maintenance Ledger (History)
Historical service logging to maintain asset resale value:
* **Fields**: Cost (₹), Technician Name, Completion Date, Service Category, Technical Notes.
* **File Vault**: Simulated drag-and-drop for Invoice PDFs and Before/After photographic proof.
`
  },
  {
    id: 'moscow',
    title: '5. MoSCoW Prioritization',
    icon: 'ListFilter',
    content: `
| Priority | Feature / Requirement | Description | Impact |
| :--- | :--- | :--- | :--- |
| **Must Have** | Multi-Unit Registration | Save Brand, Model, Serial, Location, and Room details. | **Critical**: Core asset cataloging. |
| **Must Have** | Smart Reminder Logic | Generate 30/90/180/365 days intervals on AC type parameters. | **Critical**: The core notification trigger. |
| **Must Have** | Service History Ledger | Log completed services with cost, technician, and notes. | **Critical**: Proof of maintenance. |
| **Must Have** | Unified Dashboard | Visual grid showing total units, upcoming, overdue, and calendar. | **Critical**: High usability hub. |
| **Should Have** | In-App / Email Alerts | Direct reminders sent via background simulated alerts and emails. | **High**: Drives action and compliance. |
| **Should Have** | Multi-Device Responsive UI| Flawless desktop dashboard and tactile mobile-first view. | **High**: Users check on mobile near AC. |
| **Should Have** | Calendar Schedule View | Interactive monthly layout representing HVAC pipeline dates. | **High**: Essential planning grid. |
| **Could Have** | Document & Photo Vault | Upload before/after images and drag in invoice PDFs. | **Medium**: Rich record-keeping. |
| **Could Have** | Admin Control Room | Control templates, search logs, and manage service partners. | **Medium**: Support capability. |
| **Won't Have** | IoT Temperature Sensors | Live hardware coupling to detect compressor temperature. | **Low**: Postponed for Phase 3. |
| **Won't Have** | Auto-booking HVAC Techs | Fully integrated payment and dispatch for third-party workers. | **Low**: Postponed for Marketplace phase. |
`
  },
  {
    id: 'architecture',
    title: '6. Technical Architecture',
    icon: 'Layers',
    content: `
### 6.1 Architectural Overview
The AC Maintenance Reminder platform utilizes a standard full-stack modular architecture, optimizing client responsiveness while securing server-side operations and cron dispatching.

\`\`\`
+-----------------------------------------------------------+
|                      React 19 SPA                         |
|     (Vite + Tailwind CSS v4 + Lucide-React + Motion)       |
+-----------------------------------------------------------+
                             |
                      REST API (JSON)
                             |
                             v
+-----------------------------------------------------------+
|                     Node.js / Express                     |
|           (Authentication + Business Logic Route)          |
+-----------------------------------------------------------+
         |                                           |
    Firestore SDK                              OAuth Flow
         |                                           |
         v                                           v
+------------------+                       +------------------+
|  Cloud Firestore  |                       | Google Calendar  |
| (NoSQL Database) |                       |   Outlook API    |
+------------------+                       +------------------+
\`\`\`

### 6.2 Database Entity Schema Suggestions
The database layer uses structured collections for optimal querying and indexing speed:

#### Collection: \`users\`
* \`id\`: String (Primary Key)
* \`email\`: String
* \`role\`: String ('Homeowner' | 'Property Manager' | 'Technician')
* \`createdAt\`: Timestamp

#### Collection: \`ac_units\`
* \`id\`: String (Primary Key)
* \`userId\`: String (Foreign Key -> users.id)
* \`brand\`: String
* \`modelNumber\`: String
* \`serialNumber\`: String
* \`capacity\`: Number (Tons)
* \`acType\`: String ('Split' | 'Window' | 'Cassette')
* \`installationDate\`: Date
* \`purchaseDate\`: Date
* \`warrantyExpiryDate\`: Date
* \`roomName\`: String
* \`location\`: String

#### Collection: \`reminders\`
* \`id\`: String (Primary Key)
* \`acId\`: String (Foreign Key -> ac_units.id)
* \`category\`: String
* \`intervalDays\`: Number
* \`lastCompletedDate\`: Date
* \`nextDueDate\`: Date
* \`status\`: String ('Good' | 'Due Soon' | 'Overdue')

#### Collection: \`maintenance_logs\`
* \`id\`: String (Primary Key)
* \`acId\`: String (Foreign Key -> ac_units.id)
* \`serviceDate\`: Date
* \`serviceType\`: String
* \`technicianName\`: String
* \`cost\`: Number
* \`notes\`: String
* \`invoiceFileName\`: String
* \`status\`: String

### 6.3 REST API Endpoints Suggestions
* \`POST /api/auth/register\` - Create a new user.
* \`POST /api/auth/login\` - Authorize user sessions.
* \`GET /api/ac-units\` - Retrieve all registered ACs belonging to the authenticated session.
* \`POST /api/ac-units\` - Register a new air conditioner unit.
* \`PUT /api/ac-units/:id\` - Modify existing AC technical parameters.
* \`DELETE /api/ac-units/:id\` - De-register and wipe associated timers.
* \`GET /api/reminders\` - Pull list of computed maintenance deadlines.
* \`POST /api/reminders/:id/complete\` - Complete a task, pushing out the next service cycle.
* \`GET /api/logs\` - Fetch service history ledger.
* \`POST /api/logs\` - Insert a completed service sheet, cost, and upload invoices.
`
  },
  {
    id: 'userstories',
    title: '7. User Stories & Acceptance Criteria',
    icon: 'BookOpen',
    content: `
### 7.1 User Story 1: Smart Automatic Scheduling
* **As a** Homeowner,
* **I want to** save my AC installation date and type,
* **So that** the app automatically generates standard preventive care deadlines without manual calculations.
* **Acceptance Criteria**:
  * When a new AC unit is added, the system automatically appends the 7 standard maintenance reminders (Filter, Indoor Deep, Outdoor, Gas, Annual, etc.).
  * Next Due Dates are calculated mathematically as \`Installation Date + IntervalDays\`.
  * The status changes from 'Good' to 'Due Soon' (when within 7 days of due date) and 'Overdue' (when past due date).

### 7.2 User Story 2: Centralized Property Management
* **As a** Property Manager,
* **I want to** categorize my registered units by physical Location,
* **So that** I can filter and manage high-volume units from a single dashboard.
* **Acceptance Criteria**:
  * The dashboard must feature interactive filters for Location (e.g., Home, Rental A, Rental B).
  * Statistics cards (Total Units, Overdue, Next Scheduled) must refresh dynamically when location filters are modified.
  * Search bar should scan Brand, Room Name, and Serial Number instantly.

### 7.3 User Story 3: Completing Maintenance & Document Archiving
* **As a** HVAC Tenant / Owner,
* **I want to** mark a scheduled reminder as completed and record costs and notes,
* **So that** the next reminder date recalculates and my historical ledger stays pristine.
* **Acceptance Criteria**:
  * Clicking "Mark Completed" must trigger a dialog prompting for Service Date, Technician Name, Cost (₹), and Service Notes.
  * Drag-and-drop or select file triggers a simulated upload of the invoice PDF.
  * Saving must append a completed row in the Maintenance Logs ledger, recalculate the next due date for that category (\`Completion Date + IntervalDays\`), and set the active reminder status back to 'Good'.
`
  },
  {
    id: 'nonfunctional',
    title: '8. Non-Functional & Release Plan',
    icon: 'Shield',
    content: `
### 8.1 Non-Functional Specifications
* **Performance**: The dashboard must render fully interactive under 1.2 seconds (LCP) on a standard 3G mobile network.
* **Security & Encryption**: All user passwords must be hashed server-side using bcrypt. Documents uploaded (invoices, photos) must be encrypted at rest in cloud buckets using AES-256.
* **GDPR Compliance**: Users must be able to export their full AC inventory and service history as a single clean CSV file, and execute a permanent "Delete Account" routine.
* **High Availability**: The database and notification background scheduler must achieve 99.9% uptime, utilizing serverless triggers and multi-region deployment configurations.

### 8.2 Development Roadmap & Milestones
* **Phase 1: Core Catalog & Local Reminders (Weeks 1-4)**:
  * Deploy database schema, register multi-AC profiles, compute dynamic reminder dates, and build the unified dashboard and calendar.
* **Phase 2: Notification Dispatcher & Invoice Vault (Weeks 5-8)**:
  * Integrate SMS/WhatsApp APIs, build the Node cron engine to check daily overdue tasks, and complete file upload flows.
* **Phase 3: Calendar Export & Service Marketplace (Weeks 9-12)**:
  * Enable Google Calendar sync, release the PDF report download for Property Managers, and establish links with verified local service providers.
`
  }
];
