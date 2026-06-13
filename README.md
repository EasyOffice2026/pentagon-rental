# Pentagon Rental Car | بنتاغون لتأجير السيارات

A comprehensive car rental fleet management system with bilingual support (English/Arabic) and full RTL layout.

## Features

- **Dashboard** — KPIs, revenue/expense charts, fleet status, alerts
- **Fleet Register** — Vehicle management (93+ cars), status tracking, revenue per vehicle
- **Rental Contracts** — Long-term and daily contract management with auto-calculations
- **Income Register** — Payment tracking by employee, office, and payment method
- **Expenses Register** — Categorized expense tracking (Salaries, Maintenance, Fuel, Marketing, etc.)
- **Asset Purchases** — Vehicle finance, insurance, parts, equipment tracking
- **Bank Reconciliation** — NBK bank statement matching
- **Profit & Loss** — Full income statement with EBITDA
- **Balance Sheet** — Assets, Liabilities, Equity reporting
- **Cash Flow Statement** — Operating, Investing, Financing activities
- **Projections** — Financial forecasting with trend charts
- **Excel Import** — Drag & drop Excel file import for all data types

## Tech Stack

- **Frontend**: React 19 + Vite
- **UI**: Custom CSS (matching Pentagon brand), Recharts for charts
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **Localization**: i18next (EN/AR) with full RTL support
- **Data Import**: xlsx library for Excel file parsing
- **Deployment**: Vercel

## Getting Started

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your Supabase credentials

# Run development server
npm run dev
```

## Database Setup

Run the SQL schema in your Supabase project:

```bash
# Navigate to Supabase SQL Editor and run:
database/schema.sql
```

## Excel Import

The system supports importing data from Excel files (.xlsx, .xls) for:
- Fleet/Vehicle data
- Contracts
- Income transactions
- Expenses
- Purchases
- Bank transactions

Upload files via the **Import Data** page — the system will preview data before importing.

## Project Structure

```
pentagon-rental/
├── database/
│   └── schema.sql          # PostgreSQL schema for Supabase
├── src/
│   ├── components/
│   │   ├── layout/         # Sidebar, Topbar, AppLayout
│   │   └── shared/         # KPICard, StatusBadge
│   ├── contexts/           # LanguageContext
│   ├── i18n/               # EN/AR translation files
│   ├── pages/              # All page components
│   ├── styles/             # Global CSS with RTL support
│   └── utils/              # Supabase client, formatters
├── .env.example
├── package.json
└── README.md
```

## Currency

All financial figures are in **KWD (Kuwaiti Dinar)** with 3 decimal places.

## License

Private — Pentagon Rental Car © 2026
