# 🏥 MediSynk – Smart Healthcare Management System

<p align="center">
  <b>A modern MERN Stack Healthcare Management Platform that connects Patients, Doctors, and Administrators in one secure system.</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react">
  <img src="https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=node.js">
  <img src="https://img.shields.io/badge/Express.js-API-black?style=for-the-badge&logo=express">
  <img src="https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb">
  <img src="https://img.shields.io/badge/JWT-Authentication-orange?style=for-the-badge">
</p>

---

# 📌 Overview

**MediSynk** is a full-stack healthcare management web application developed using the **MERN Stack**. It provides a centralized platform where **Patients**, **Doctors**, and **Administrators** can securely manage appointments, payments, and healthcare operations through role-based dashboards.

The platform is designed to simplify hospital workflows, reduce manual processes, and deliver a seamless digital healthcare experience.

---

# ✨ Features

## 👨‍⚕️ Patient Portal

- Secure Registration & Login
- Browse Doctors
- Book Appointments
- Cancel Appointments
- Online Payment
- View Appointment History
- Manage Profile

---

## 🩺 Doctor Portal

- Secure Authentication
- Dashboard
- View Patient Appointments
- Accept/Reject Appointments
- View Patient Details
- Track Earnings
- Update Profile

---

## 👨‍💼 Admin Portal

- Secure Admin Dashboard
- Manage Doctors
- Manage Patients
- View All Appointments
- Monitor System Activities
- Approve & Manage Doctors

---

# 🔐 Authentication & Security

- JWT Authentication
- Role-Based Access Control (RBAC)
- Protected Routes
- Password Hashing using bcrypt
- Secure REST APIs

---

# 🚀 Tech Stack

## Frontend

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Tailwind CSS / Bootstrap

## Backend

- Node.js
- Express.js

## Database

- MongoDB

## Authentication

- JWT (JSON Web Token)
- bcrypt.js

## Tools

- Git
- GitHub
- Postman
- VS Code

---

## 📂 Project Structure

```text
MediSynk/
│
├── 📁 admin
│   ├── 📁 public
│   ├── 📁 src
│   │   ├── 📁 assets
│   │   ├── 📁 components
│   │   │   ├── Navbar.jsx
│   │   │   └── Sidebar.jsx
│   │   ├── 📁 context
│   │   │   ├── AdminContext.jsx
│   │   │   ├── AppContext.jsx
│   │   │   └── DoctorContext.jsx
│   │   ├── 📁 pages
│   │   │   ├── 📁 Admin
│   │   │   │   ├── AddDoctor.jsx
│   │   │   │   ├── AllAppointments.jsx
│   │   │   │   ├── Dashboard.jsx
│   │   │   │   └── DoctorsList.jsx
│   │   │   └── 📁 Doctor
│   │   │       ├── DoctorAppointments.jsx
│   │   │       ├── DoctorDashboard.jsx
│   │   │       ├── DoctorProfile.jsx
│   │   │       └── Login.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   ├── index.html
│   └── README.md
│
├── 📁 backend
│   ├── 📁 config
│   │   ├── cloudinary.js
│   │   └── mongodb.js
│   ├── 📁 controllers
│   │   ├── adminController.js
│   │   ├── doctorController.js
│   │   └── userController.js
│   ├── 📁 middleware
│   │   ├── authAdmin.js
│   │   ├── authDoctor.js
│   │   ├── authUser.js
│   │   └── multer.js
│   ├── 📁 models
│   │   ├── appointmentModel.js
│   │   ├── doctorModel.js
│   │   └── userModel.js
│   ├── 📁 routes
│   │   ├── adminRoute.js
│   │   ├── doctorRoute.js
│   │   └── userRoute.js
│   ├── server.js
│   ├── .gitignore
│   ├── package.json
│   └── package-lock.json
│
├── 📁 frontend
│   ├── 📁 public
│   ├── 📁 src
│   │   ├── 📁 assets
│   │   ├── 📁 Components
│   │   │   ├── Banner.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── RelatedDoctors.jsx
│   │   │   ├── SpecialtyMenu.jsx
│   │   │   └── TopDoctors.jsx
│   │   ├── 📁 context
│   │   │   └── AppContext.jsx
│   │   ├── 📁 Pages
│   │   │   ├── About.jsx
│   │   │   ├── Appointment.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Doctors.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── MyAppointments.jsx
│   │   │   └── MyProfile.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   ├── tailwind.config.js
│   ├── vite.config.js
│   ├── index.html
│   └── README.md
│
├── .gitignore
├── LICENSE
└── README.md
```

---

# 👥 User Roles

## 🧑 Patient

- Register/Login
- Search Doctors
- Book Appointment
- Cancel Appointment
- Online Payment
- Appointment History

---

## 👨‍⚕️ Doctor

- Login
- Manage Appointments
- View Patients
- Track Earnings
- Accept/Reject Requests

---

## 👨‍💼 Administrator

- Manage Doctors
- Manage Patients
- View All Appointments
- Dashboard Management
- System Monitoring

---

# 💻 Installation

## Clone the Repository

```bash
git clone https://github.com/nitin-8736/MediSynk.git
```

```
cd MediSynk
```

---

## Install Dependencies

### Backend

```bash
cd backend
npm install
```

### Frontend

```bash
cd ../frontend
npm install
```

### Admin

```bash
cd ../admin
npm install
```

---

# ▶️ Run the Application

### Backend

```bash
cd backend
npm start
```

### Frontend

```bash
cd frontend
npm run dev
```

### Admin Panel

```bash
cd admin
npm run dev
```

---

# 🌟 Key Highlights

- Modern MERN Stack Architecture
- Responsive User Interface
- Secure Authentication
- Role-Based Authorization
- Appointment Scheduling System
- Online Payment Integration
- RESTful APIs
- Scalable Project Structure
- Clean & Maintainable Code

---

# 🔮 Future Enhancements

- Email Notifications
- SMS Appointment Alerts
- Video Consultation
- Medical Report Upload
- Electronic Health Records (EHR)
- AI-powered Doctor Recommendation
- Analytics Dashboard
- Multi-language Support

---

# 📖 Learning Outcomes

This project helped strengthen my understanding of:

- Full Stack MERN Development
- REST API Development
- Authentication & Authorization
- MongoDB Database Design
- Backend Architecture
- State Management
- Role-Based Access Control
- Project Deployment
- Git & GitHub Workflow

---

# 🤝 Contributing

Contributions, suggestions, and improvements are always welcome.

1. Fork the repository
2. Create a new branch
3. Commit your changes
4. Push to your branch
5. Open a Pull Request

---

# ⭐ Support

If you found this project helpful, consider giving it a **⭐ Star** on GitHub. Your support motivates me to build more useful projects.

---

# 👨‍💻 Developer

**Nitin**

MCA Student | Full Stack MERN Developer | Data Analyst | AI Enthusiast

---

## 📄 License

This project is licensed under the MIT License.

---

## 💙 Thank You for Visiting!

*"Building technology that makes healthcare smarter, faster, and more accessible."*
