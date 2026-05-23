# 🩺 SmartHealthConnect_backend

**SmartHealthConnect_backend** is the secure, high-performance backend service for the SmartHealthConnect Android application — a unified healthcare platform supporting appointment scheduling, personal health records, and rural health outreach. Built with **FastAPI** and **PostgreSQL**, it provides structured, scalable APIs for patients, health workers, and healthcare providers.

---

## 🚀 Features

- 🔐 JWT-based user authentication and secure session handling  
- 👥 Role-Based Access Control (RBAC) for patients, health workers, and admins  
- 🗓️ Appointment booking, history tracking, and provider slots  
- 📄 Health record management: vitals, conditions, diagnostics, prescriptions  
- 🔌 Offline sync support for rural health workers  
- 📊 Analytics-ready structure for monitoring usage and care delivery  
- 🧩 Designed for interoperability with **ABDM (Ayushman Bharat Digital Mission)**  
- 📦 Modular architecture for easy scaling and integration

---

## 🧱 Tech Stack

| Layer            | Technology                                      |
|------------------|--------------------------------------------------|
| Framework        | FastAPI (Python 3.11+)                           |
| Database         | PostgreSQL (async with SQLAlchemy + Alchemical) |
| Auth             | JWT (PyJWT) with Role-Based Access Control      |
| ORM              | SQLAlchemy (2.x), Alchemical (async ORM)        |
| API Schema       | Pydantic                                        |
| Migrations       | Alembic                                         |
| Background Jobs  | Celery + Redis                                  |
| Real-Time Comm   | WebRTC                                          |
| Server Runtime   | Uvicorn (ASGI server)                           |
| Deployment       | Docker (containerized backend service)          |

---

## 🧭 API Modules

- `/auth/` – Login, registration, JWT token management  
- `/users/` – Patient and health worker profiles  
- `/appointments/` – Bookings, availability, visit history  
- `/records/` – Health summaries, vitals, reports, prescriptions  
- `/sync/` – Offline record submission and reconciliation  
- `/admin/` – Admin analytics, role management (restricted)

---

## 📂 Folder Structure

```
SmartHealthConnect_backend/
├── microservices/
│   └── core_service/
│       └── app/
│           ├── config/           # App settings, environment configs
│           ├── routes/           # FastAPI route handlers
│           ├── models/           # SQLAlchemy ORM models
│           ├── schemas/          # Pydantic request/response schemas
│           ├── services/         # Business logic and use case layers
│           ├── utils/            # Helper utilities and shared functions
│           ├── main.py           # FastAPI application entry point
│           ├── requirements.txt  # Python dependencies for this service
│           └── Dockerfile        # Dockerfile for building core_service container
├── .env                          # Environment variables
├── docker-compose.yml            # Compose config for FastAPI, Redis, DB, etc.
└── README.md                     # Project documentation

```
---

## ⚙️ Getting Started

### 1. Clone the Repository

```bash
git clone git@github.com:your-org/SmartHealthConnect_backend.git
cd SmartHealthConnect_backend
```

### 2. Create and Activate a Virtual Environment
```bash
python3 -m venv venv
source venv/bin/activate  # or venv\Scripts\activate on Windows
```

### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

---

## 🔐 Security and Privacy

- JWT-based authentication and refresh token flow
- All data access gated via role-based permissions
- Patient-centric data access with opt-in record sharing
- Scalable architecture ready for integration with national health IDs (e.g., ABHA)

---

## 🧪 Testing
Coming soon — or use pytest with the provided test client setup in app/tests/.

---

## 📜 License
This is a private project under development. All rights reserved.
Not to be copied, reused, or distributed without explicit permission.

---

## 👥 Contributors
1. Daniel Julius Sam

2. Manjith M

3. Amaljith UK

4. Savio Joemon


