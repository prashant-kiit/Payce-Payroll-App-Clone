# Payroll App

A full-stack payroll management system for handling employees, attendance, salary structures, and pay drives, with automatic payslip generation.

## Tech Stack

**Backend**
- Node.js / Express
- MongoDB with Mongoose
- Cookie-based authentication middleware
- PDFKit (payslip PDF generation)
- Twilio (SMS notifications)
- node-schedule (scheduled jobs)

**Frontend**
- React 18 + Vite
- React Router
- TanStack Query
- React Hook Form
- Axios

## Project Structure

```
Payroll-App/
├── backend/
│   ├── server.js              # App entry point
│   ├── database.js            # MongoDB connection
│   ├── models/                # Mongoose schemas (employee, attendance, payDrive, salaryComponent, ...)
│   ├── routes/                # Express route handlers
│   ├── middleware/             # Auth & payslip generation middleware
│   ├── service/                # Business logic (attendance processing, encryption, messaging)
│   └── paySlips/               # Generated payslip PDFs
└── frontend/
    ├── src/
    │   ├── Attendance/         # Attendance tracking components
    │   ├── Payroll/            # Core payroll UI (employees, salary templates, pay drives, auth)
    │   └── Performance/        # Performance-related components
    └── vite.config.js
```

## Features

- Employee management (add, edit, list)
- Organization, department, designation, and location setup
- Salary components and salary templates
- Pay drives with pay history tracking
- Attendance tracking (weekly view)
- Automated payslip generation (PDF)
- SMS notifications via Twilio
- Cookie/token-based authentication

## Getting Started

### Prerequisites
- Node.js
- MongoDB running locally or a connection URI

### Backend

```bash
cd backend
npm install
npm start
```

The server runs at `http://127.0.0.1:3000/app`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173` (Vite default) and expects the backend API at `http://127.0.0.1:3000/app`.

## Scripts

**Frontend** (`frontend/package.json`)
- `npm run dev` — start Vite dev server
- `npm run build` — production build
- `npm run lint` — run ESLint
- `npm run preview` — preview production build

## License

Internal project — no license specified.
