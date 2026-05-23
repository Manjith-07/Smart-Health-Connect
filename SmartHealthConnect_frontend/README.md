# 📱 SmartHealthConnect_frontend

**SmartHealthConnect** is a mobile-first healthcare application for Android, built with **React Native**, that provides a unified platform for managing medical appointments, personal health records, and rural healthcare outreach. The app is designed to bridge healthcare access gaps between rural and urban populations, offering digital health services directly to patients and health workers.

This project aims to improve healthcare accessibility and data continuity by allowing patients to register their health profiles, manage appointments, view prescriptions and lab reports, and maintain a digital health history. Rural health workers can use the app in offline mode to assist patients with registration, record vital signs, and sync data when internet access is available. The system supports the collection of essential medical data including demographics, insurance or ABHA ID, known conditions, allergies, medications, diagnostics, immunization records, and visit history.

All sensitive health data is encrypted both at rest and in transit. Secure authentication is handled using **JWT (JSON Web Tokens)**, and **Role-Based Access Control (RBAC)** ensures that patients, health workers, and providers access only the information relevant to their role. Consent-based sharing mechanisms put patients in control of their own data.

---

## 🚀 Features

- 📋 Patient registration and profile management  
- 🗓️ Appointment booking and history tracking  
- 💊 Access to prescriptions and lab results  
- 🔌 Offline mode for rural health workers with sync-on-connect  
- 🔐 JWT-based secure authentication and role-based access  
- 🔎 QR code support for patient identification  
- 📞 Teleconsultation-ready (WebRTC integration planned)

---

## 🎯 Objective

To improve healthcare access by building a secure, offline-capable Android application that enables:
- Patients to book appointments, view medical history, and manage personal records  
- Health workers to assist patients in rural areas, even without internet connectivity  
- Interoperability with national initiatives like **ABDM (Ayushman Bharat Digital Mission)**

---

## 👥 Target Users

- **Patients** (rural & urban)  
- **Health workers** (ASHA, ANM, etc.)  
- **Doctors**, **pharmacists**, and **lab technicians** (via backend integration)

---

## 🔐 Privacy & Security

- 🔒 All health data is **encrypted at rest and in transit**  
- 🔐 **JWT (JSON Web Tokens)** are used for secure authentication  
- 👥 **Role-Based Access Control (RBAC)** ensures proper data visibility  
- ✅ Consent-based data sharing by patients

---

## 🛠️ Tech Stack

### 📱 Frontend
- React Native (Android)
- Zustand / Redux (for state management)
- SQLite (offline data storage)
- Axios (API communication)
- React Navigation

### 🌐 Backend (separate repo)
- Python 3.x with FastAPI (REST API)
- PostgreSQL (central database)
- JWT Auth with Role-Based Access Control
- Optional: Redis for caching, WebRTC for telemedicine

---

## 📂 Folder Structure (Frontend)
```
SmartHealthConnect_frontend/
├── android/
├── assets/
├── components/
├── screens/
├── services/
├── store/
├── utils/
├── App.tsx
├── .env
├── .gitignore
└── package.json
```
---

## 📦 Installation

1. **Clone the repository (access required)**
```bash
git clone git@github.com:your-org/SmartHealthConnect_frontend.git
cd SmartHealthConnect_frontend
npm install
# or
yarn
npx react-native run-android
```

---

## 📜 License

This is a private project under active development. All rights reserved by the project owners.
Do not copy, distribute, or reuse without explicit permission.

---

## 🤝 Contributors

1. Daniel Julius Sam

2. Manjith M

3. Amaljith UK

4. Savio Joemon

