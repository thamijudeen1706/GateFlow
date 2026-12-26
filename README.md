<div align="center">

# 🎟️ GateFlow

### One Pass. One Entry. Even Offline.

An offline-first campus event management and intelligent check-in system designed to handle real-world operational failures.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)

![Award](https://img.shields.io/badge/ShipFast_2026-Runner--Up-C0C0C0?style=for-the-badge)
![Tests](https://img.shields.io/badge/Tests-13_Passed-16A34A?style=for-the-badge)
![Offline](https://img.shields.io/badge/Offline-Supported-059669?style=for-the-badge)

[🚀 Live Prototype](https://gateflow-techfest-26-desk.adventurouscivet5.chatgpt.site) •
[🎥 Demo Video](https://drive.google.com/file/d/1U610vp5gm4-MREK5G-8LtLq_G1sUcom4/view?usp=drivesdk) •
[🏆 Hackathon](https://unstop.com/hackathons/shipfast-acm-student-chapter-xim-university-1861107)

</div>

---

## 🏆 Achievement & Recognition

**🥈 Second Prize – ShipFast 2026**

GateFlow secured Runner-Up position in a 15-hour individual online hackathon organized by the ACM Student Chapter, XIM University.

| Category | Details |
|---|---|
| Achievement | 🥈 Second Prize |
| Official Rank | 2 |
| Evaluation Score | 8.7 |
| Organizer | ACM Student Chapter, XIM University |
| Platform | Unstop |
| Participation | Individual |
| Duration | 15 Hours |
| Registered Participants | 40 |
| Developer | THAMIJUDEEN M |
| Institution | Mailam Engineering College, Tamil Nadu |
| Department | B.Tech Information Technology |

The competition challenged participants to interpret an incomplete client brief, identify hidden operational requirements and demonstrate a working prototype under realistic failure conditions.

---

## 📌 Project Overview

Imagine hundreds of students waiting outside an auditorium when the campus Wi-Fi suddenly disconnects.

How can volunteers continue verifying passes while preventing duplicate entries and protecting attendance records?

GateFlow addresses this problem through local-first verification, persistent browser storage, transactional check-ins and automatic receipt synchronization.

### Project Highlights

| 500 | 4 | 125 | 13 |
|:---:|:---:|:---:|:---:|
| Designed Capacity | Technical Workshops | Seats per Workshop | Automated Tests Passed |

---

## 🎯 Problem Statement

A college is organizing its annual technical festival with 500 students and four technical workshops.

The organizers require a reliable system to:

- Issue unique digital event passes.
- Verify students at workshop entrances.
- Prevent duplicate admissions.
- Continue operating during network outages.
- Maintain accurate attendance records.
- Prevent workshop overbooking.
- Recover pending check-ins after connectivity returns.

The client brief intentionally omitted several operational details, requiring independent engineering decisions and practical assumptions.

---

## 📸 Application Preview

### 01. Dashboard

Monitor registrations, attendance, workshop occupancy, available seats and recent check-ins.

![GateFlow Dashboard](dashboard.png)

### 02. Intelligent Check-In Desk

Verify digital passes using camera scanning, QR image upload or manual pass codes.

![GateFlow Check-in Desk](checkin.png)

### 03. Offline & Synchronization Center

Monitor local storage, pending check-ins, connectivity, failed delivery attempts and server confirmations.

![GateFlow Sync Center](sync.png)

---

## ✨ Features

### 🎫 Digital Pass Management

- Unique QR-based digital tickets
- Human-readable pass identification codes
- Student registration validation
- Department and academic year selection
- Workshop selection
- Automatic capacity validation
- Duplicate registration prevention
- Downloadable digital passes
- Printable tickets
- Lost-pass recovery and reprinting
- Copy pass code functionality

### 📷 Smart Check-In System

- Live camera QR scanning
- QR image upload
- Manual pass code verification
- Active workshop selection
- Instant admission feedback
- Duplicate entry detection
- Invalid pass rejection
- Wrong workshop detection
- Original check-in timestamp display
- Keyboard shortcuts for faster verification
- Recent check-in history

### 🌐 Offline-First Functionality

- IndexedDB local database
- Persistent attendance records
- Service worker application caching
- Offline pass verification
- Network connectivity monitoring
- Server health checks
- Pending event queue
- Automatic synchronization retries
- Manual retry functionality
- Offline reload support after preparation
- Event acknowledgment validation

### 📊 Analytics & Attendance

- Registration statistics
- Workshop occupancy monitoring
- Attendance percentage
- Checked-in student count
- Awaiting-entry count
- Remaining seat availability
- Visual attendance indicators
- Searchable student directory
- Workshop and attendance filters
- CSV attendance export
- Recent activity history

### ⚙️ Operational Tools

- Dedicated synchronization center
- Device-specific desk identification
- Local storage status
- Offline readiness indicator
- Server receipt monitoring
- Failed synchronization tracking
- Demo data restoration
- Built-in desk instructions
- Responsive user interface

---

## 🏗️ System Architecture

![GateFlow System Architecture](architecture.png)

GateFlow follows an offline-first architecture where admission decisions are processed locally, allowing volunteers to continue operating during temporary network failures.

### Architecture Layers

| Layer | Technology | Responsibility |
|---|---|---|
| Presentation | React, TypeScript | User interface and interaction |
| Styling | Tailwind CSS, Lucide | Responsive design and icons |
| Business Logic | TypeScript | Registration and admission rules |
| Local Database | IndexedDB, Dexie.js | Persistent roster and attendance |
| Offline Support | Service Worker | Application resource caching |
| QR Processing | QRCode, jsQR | Ticket generation and verification |
| Synchronization | HTTP API | Pending receipt delivery |
| Server Storage | SQL, SQLite | Transaction receipt storage |
| Build Tool | Vite | Development and production builds |
| Testing | Node.js Test Runner | Automated validation |

---

## 🔄 System Workflow

```mermaid
flowchart TD
    A["Student Registration"] --> B{"Register Number Unique?"}

    B -->|No| C["Reject Duplicate Registration"]
    B -->|Yes| D{"Seats Available?"}

    D -->|No| E["Workshop Full"]
    D -->|Yes| F["Generate QR Pass"]

    F --> G["Store Pass in IndexedDB"]
    G --> H["Scan QR or Enter Pass Code"]

    H --> I{"Valid Pass and Workshop?"}

    I -->|No| J["Reject Entry"]
    I -->|Yes| K{"Already Checked In?"}

    K -->|Yes| L["Block Duplicate Entry"]
    K -->|No| M["Save Attendance and Queue Receipt"]

    M --> N{"Storage Successful?"}

    N -->|No| O["Rollback and Report Failure"]
    N -->|Yes| P["Grant Entry"]

    P --> Q{"Network Available?"}

    Q -->|No| R["Retain Pending Receipt"]
    Q -->|Yes| S["Synchronize with Server"]

    R -->|Reconnect| S

    S --> T{"Receipt Confirmed?"}

    T -->|Yes| U["Clear Pending Receipt"]
    T -->|No| R

    style A fill:#2563eb,color:#fff
    style F fill:#2563eb,color:#fff
    style P fill:#059669,color:#fff
    style L fill:#dc2626,color:#fff
    style J fill:#dc2626,color:#fff
    style R fill:#d97706,color:#fff
    style U fill:#059669,color:#fff
```

---

## 🛡️ Edge Cases & Failure Handling

A primary engineering objective was to identify problems that the original client brief did not explicitly describe.

| Failure Scenario | Implemented Solution |
|---|---|
| Same pass scanned twice | Reject repeat admission and display original timestamp |
| Network disconnects | Continue verification using the local roster |
| Duplicate entry while offline | Check locally persisted attendance status |
| Browser refresh during outage | Restore cached application and stored records when prepared |
| Rapid verification attempts | Serialize admission updates through database transactions |
| Duplicate student registration | Enforce normalized register-number uniqueness |
| Workshop reaches capacity | Block further registration |
| Wrong workshop selected | Reject entry without consuming the pass |
| Invalid pass code | Reject unknown records |
| Camera permission denied | Provide manual pass verification |
| Damaged QR code | Support manual code entry |
| Lost digital ticket | Retrieve and reprint the original ticket |
| Synchronization request fails | Retain pending receipt and retry |
| Incorrect server acknowledgment | Preserve the queued operation |
| Repeated server request | Recognize identical event retries |
| Local database write failure | Roll back incomplete admission |
| Empty attendee search | Display an appropriate empty state |
| Concurrent final-seat requests | Apply transactional capacity validation |

---

## 💡 Key Engineering Decisions

### 1. Offline-First Verification

The check-in desk uses a locally stored roster so network availability does not determine whether a known student can be verified.

### 2. Atomic Attendance Recording

Attendance updates, activity records and pending receipts are written within a database transaction.

If an operation fails, incomplete changes are rolled back before admission is confirmed.

### 3. Idempotent Synchronization

Each new synchronization event receives a unique event identifier.

Repeated delivery attempts can be recognized by the server, reducing duplicate receipt creation.

### 4. Reliable Recovery

Pending events remain stored until the server returns a matching acknowledgment.

When connectivity returns, the application retries delivery while the desk is open.

### 5. Privacy-Conscious Receipt Storage

The receipt API stores operational identifiers, workshop information and timestamps without transmitting student names or college register numbers.

---

## 🧪 Automated Testing

**13 automated tests passed during local validation.**

| Test Scenario | Result |
|---|:---:|
| Unique seeded pass generation | ✅ Passed |
| Valid entry and duplicate rejection | ✅ Passed |
| QR encoding, decoding and replay | ✅ Passed |
| Registration normalization | ✅ Passed |
| Concurrent registration requests | ✅ Passed |
| Capacity and final-seat race | ✅ Passed |
| Invalid and wrong-workshop passes | ✅ Passed |
| Offline persistence and recovery | ✅ Passed |
| Rapid verification callbacks | ✅ Passed |
| Database transaction rollback | ✅ Passed |
| Failed synchronization and recovery | ✅ Passed |
| Duplicate server receipts | ✅ Passed |
| Demo data restoration | ✅ Passed |

### Validation Summary

- 13 automated tests passed
- 0 failed tests
- TypeScript validation passed
- Production build passed
- Local offline recovery tested

The 500-student capacity represents the intended event size. A simultaneous 500-user production load test has not been performed.

📄 [View Detailed Testing Documentation](TESTING.md)

---

## 🎮 Try the Live Prototype

### Test 1 — Normal Check-In

1. Open the live application.
2. Navigate to Issue Pass.
3. Enter fictional student details.
4. Select an available workshop.
5. Generate a digital ticket.
6. Proceed to the Check-in Desk.
7. Verify the pass.

**Expected result:** Access Granted.

### Test 2 — Duplicate Entry

1. Use the previously verified pass.
2. Click Verify again.

**Expected result:** Access Denied — Already Checked In.

### Test 3 — Offline Check-In

1. Open Sync Center while online.
2. Confirm that offline reload is ready.
3. Keep the same browser profile.
4. Disconnect Wi-Fi or enable browser offline mode.
5. Verify a different, unused pass from the local roster.
6. Inspect pending check-ins in Sync Center.
7. Restore connectivity.

**Expected result:** The admission is saved locally and its receipt is synchronized after successful server acknowledgment.

The submitted demo video covers the normal admission and duplicate rejection workflows. Offline functionality can be tested directly in the live prototype.

---

## 🧠 Business Assumptions

| Workshop | Capacity |
|---|---:|
| AI & Machine Learning | 125 |
| Full Stack Development | 125 |
| Cybersecurity | 125 |
| Cloud Computing | 125 |
| **Total** | **500** |

- Each college register number represents one student.
- Each student can register for one workshop.
- Each digital pass permits one admission.
- Staff verify student identity against their college ID.
- One designated browser profile handles each workshop during offline operation.
- The application and roster are prepared online before admissions begin.

---

## 🛠️ Technology Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide React

### Database & Offline Storage

- IndexedDB
- Dexie.js
- Service Workers
- Cache API

### Backend & Synchronization

- HTTP Receipt API
- Node.js
- SQLite
- SQL Database
- Drizzle ORM

### QR Processing

- QRCode
- jsQR

### Testing & Development

- Node.js Test Runner
- Fake IndexedDB
- GitHub
- OpenAI Codex

---

## 🚀 Installation & Setup

### Prerequisites

- Node.js 24
- npm
- Chrome or Microsoft Edge

### Step 1 — Clone the Repository

```bash
git clone https://github.com/thamijudeen1706/GateFlow.git
cd GateFlow
```

If the source is packaged inside GateFlow.zip, extract it and open the directory containing package.json.

### Step 2 — Install Dependencies

```bash
npm ci
```

### Step 3 — Run Automated Tests

```bash
npm test
```

### Step 4 — Build the Application

```bash
npm run build
```

### Step 5 — Start the Server

```bash
npm start
```

Open the application at:

```text
http://localhost:4173
```

The local setup uses SQLite and does not require external database credentials.

---

## 📈 Scalability & Future Improvements

The current prototype prioritizes reliable admission at a designated offline desk.

Independent offline devices cannot immediately share attendance state. Consequently, separate disconnected devices accepting the same workshop's tickets could admit the same pass.

Future improvements would address these limitations through:

- [ ] Centralized real-time admission coordination
- [ ] Local campus network fallback server
- [ ] Multi-gate conflict prevention
- [ ] Server-side atomic admission validation
- [ ] Cryptographically signed QR passes
- [ ] Role-based access control
- [ ] Volunteer-only scanning mode
- [ ] Pass cancellation and revocation
- [ ] Centralized roster backup and recovery
- [ ] Large-scale concurrency and load testing

---

## 📚 Technical Concepts Demonstrated

- Offline-first application architecture
- Database transactions
- Atomic operations
- Idempotency
- Concurrency handling
- Client-server synchronization
- Persistent browser storage
- Network failure recovery
- Input validation
- QR-based verification
- Automated software testing
- Engineering trade-off analysis
- Responsive interface design

---

## 👨‍💻 Developer

### THAMIJUDEEN M

**B.Tech – Information Technology**  
Mailam Engineering College, Tamil Nadu, India

Aspiring Software Development Engineer interested in full-stack development, backend engineering and building reliable software that solves practical problems.

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/thamijudeen1706)

Developed as an individual hackathon project with AI-assisted development using ChatGPT and OpenAI Codex, permitted under the competition rules.

---

## 🙏 Acknowledgements

- ACM Student Chapter, XIM University
- ShipFast 2026 Organizing Team
- Unstop
- Open-source contributors and maintainers

---

<div align="center">

### 🥈 ShipFast 2026 Runner-Up

**GateFlow — One Pass. One Entry. Even Offline.**

*Designed around real-world failures. Built for reliable check-ins.*

</div>
