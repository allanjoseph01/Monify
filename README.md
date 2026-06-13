# Monify 💰

Monify is a high-performance, secure, and professional personal finance management platform. It has evolved from a standalone backend to a comprehensive, multi-service system comprising a responsive web application, a secure Node.js API gateway, and an AI-powered microservice.

---

## 🏗️ System Architecture

Monify is designed as a monorepo containing three core components:

```mermaid
graph TD
    Client[Next.js Web Client] <-->|HTTP / JSON / Cookies| Server[Express API Server]
    Server <-->|SQL| DB[(PostgreSQL Database)]
    Server <-->|Cache / Rate Limiting| Redis[(Redis Caching)]
    Server <-->|Internal HTTP / x-internal-key| AI[FastAPI AI Service]
    AI <-->|Raw SQL / Analytics| DB
```

1. **Frontend (`/frontend`)**: A modern Next.js client built with React 19, TypeScript, and Tailwind CSS.
2. **Backend Server (`/server`)**: An Express.js API gateway that manages authentication, business logic, role-based controls, data persistence, and proxies requests to the AI microservice.
3. **AI Microservice (`/monify-ai`)**: A FastAPI Python service providing intelligent financial insights, anomaly detection, category predictions, and health score calculations.

---

## 🚀 Key Features

### 🔐 Security & Access Control
- **Multi-Role RBAC**: Support for `ADMIN`, `USER`, and `ANALYST` roles with access permissions enforced at the route level.
- **Dual-Token JWT Auth**: Secure cookie-based authorization utilizing RSA-256 public/private key pairs with automatic token rotation.
- **API Key Protection**: Public endpoints protected by client-level API keys (`x-api-key`).
- **Internal Service Communication**: Secure communication between Express.js and the Python AI service using dedicated signature headers (`x-internal-key`).
- **Audit Logging**: Automatic database-driven logs of administrative and sensitive operations.

### 📈 AI-Powered Insights
- **Financial Health Score**: Calculates an overall rating (0–100) based on savings metrics, spending ratios, and payment consistency.
- **Expense Anomaly Detection**: Uses statistical Z-score algorithms to catch unusual spending patterns.
- **Spending Forecasts**: Implements Linear Regression models to predict future monthly expenses based on historical category trends.
- **Smart Category Suggestions**: Uses Naive Bayes text classification to recommend transaction categories from merchant names and descriptions.

### 💼 Financial & User Management
- **Transaction Ledger**: Track income, expenses, and transfers with customizable categories, tags, and icons.
- **Analytical Dashboard**: Interactive visualizations showing cash flow charts, category breakdown ring-charts, and spending lists.
- **User Directory**: Complete user profile management and status controls (active, suspended) for administrative tasks.

---

## 💻 Tech Stack

### Frontend
- **Framework**: Next.js 16 (React 19 & App Router)
- **Styling**: Tailwind CSS v4, Framer Motion
- **State Management**: Zustand
- **Charts**: Recharts
- **Forms**: React Hook Form & Zod validation
- **HTTP Client**: Axios

### Backend API Server
- **Runtime**: Node.js & TypeScript
- **Framework**: Express.js
- **Database ORM**: Prisma (PostgreSQL)
- **Caching**: Redis (Rate limiting and blacklist)
- **Documentation**: Swagger UI & OpenAPI 3.0 via `zod-to-openapi`

### AI Microservice
- **Framework**: Python 3.11+ & FastAPI
- **Data & ML Libraries**: Pandas, Scikit-learn, NumPy
- **Database Client**: SQLAlchemy (Raw SQL queries for fast aggregation)

---

## 📂 Project Structure

```text
Monify/
├── frontend/                # Next.js web application
│   ├── src/
│   │   ├── app/             # App Router pages ((auth), (app) dashboard, records, AI, users)
│   │   ├── components/      # UI components (charts, forms, layouts)
│   │   ├── store/           # Zustand stores for auth & state
│   │   └── hooks/           # Custom React hooks
│   └── package.json
│
├── server/                  # Node.js + Express API Server
│   ├── prisma/              # Schema definition and database migrations
│   ├── scripts/             # Seeding utility scripts
│   ├── src/
│   │   ├── controllers/     # Route handlers
│   │   ├── services/        # Business logic layer (includes AI proxy service)
│   │   ├── routes/          # Express route registration
│   │   ├── middlewares/     # Auth, RBAC, and validation middlewares
│   │   └── index.ts         # Backend entrypoint
│   └── package.json
│
└── monify-ai/               # Python FastAPI AI microservice
    ├── app/
    │   ├── api/             # API endpoints (anomalies, forecast, suggest, health-score)
    │   ├── services/        # ML models and calculation logic
    │   └── main.py          # FastAPI startup and config
    ├── requirements.txt     # Python dependencies
    └── venv/                # Local Python virtual environment
```

---

## ⚙️ Setup & Installation

### 1. Prerequisites
- **Node.js**: v18+
- **Python**: v3.11+
- **PostgreSQL**: Running instance
- **Redis**: Running instance (for backend rate limiting)

---

### 2. Backend Server Setup

1. Navigate to the `server/` directory and install dependencies:
   ```bash
   cd server
   npm install
   ```

2. Configure the environment variables in `server/.env` (use `.env.example` as a template):
   ```env
   PORT=9090
   NODE_ENV=development
   DATABASE_URL="postgresql://username:password@localhost:5432/monify"
   REDIS_URL="redis://localhost:6379"
   X_API_KEY="your_secure_client_api_key"
   # Generate your RSA-256 keys or use standard strings for local development
   JWT_PRIVATE_KEY="your_private_key"
   JWT_PUBLIC_KEY="your_public_key"
   ```

3. Deploy database tables and seed initial roles & permissions:
   ```bash
   npx prisma db push
   npx ts-node scripts/seed-roles.ts
   ```

4. Start the Express server:
   ```bash
   npm run dev
   ```
   The backend API will run on `http://localhost:9090` and the API documentation will be available at `http://localhost:9090/api-docs`.

---

### 3. AI Service Setup

1. Navigate to the `monify-ai/` directory:
   ```bash
   cd ../monify-ai
   ```

2. Initialize virtual environment & install dependencies:
   ```bash
   python -m venv venv
   # On macOS/Linux:
   source venv/bin/activate
   # On Windows (PowerShell):
   .\venv\Scripts\Activate.ps1
   
   pip install -r requirements.txt
   ```

3. Configure environment variables in `monify-ai/.env`:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/monify"
   INTERNAL_SERVICE_KEY="your_shared_internal_secret_key"
   ```

4. Run the microservice:
   ```bash
   python -m app.main
   ```
   The AI microservice will run on `http://localhost:8001`.

---

### 4. Frontend Web App Setup

1. Navigate to the `frontend/` directory and install dependencies:
   ```bash
   cd ../frontend
   npm install
   ```

2. Create a `.env.local` file:
   ```env
   NEXT_PUBLIC_API_URL="http://localhost:9090/api"
   NEXT_PUBLIC_X_API_KEY="your_secure_client_api_key"
   ```

3. Start the Next.js development server:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:3000`.

---

## 📄 API Documentation

- **Interactive Swagger Docs**: Spin up the backend server and head to `http://localhost:9090/api-docs`.
- **API Authentication**:
  - Secure requests must include the custom header `x-api-key` corresponding to your configuration.
  - User authorization uses HttpOnly cookie-based JWT access tokens (`accessToken` and `refreshToken`).

---

## 🛡️ License

This project is licensed under the ISC License.

---
*Built with ❤️ for a smarter financial future.*
