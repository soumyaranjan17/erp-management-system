# 🚀 NexusERP

> **Enterprise-Grade ERP Management System built with React.js**

A modern, scalable, and production-ready Enterprise Resource Planning (ERP) frontend inspired by **Oracle Fusion**, **SAP Fiori**, **Microsoft Dynamics 365**, **Zoho Books**, and **Odoo Enterprise**.

NexusERP is designed using a modular architecture with reusable UI components, config-driven CRUD modules, responsive dashboards, and enterprise development practices. It is fully prepared for integration with a Spring Boot REST API and JWT authentication.

---

## ✨ Key Highlights

- 🏢 Enterprise-grade modular architecture
- 📊 Professional analytics dashboard
- 📦 Config-driven CRUD engine
- ⚡ High-performance reusable components
- 🔒 JWT Authentication Ready
- 📱 Fully responsive design
- 📈 Interactive charts & reports
- 🎨 Modern Blue & White enterprise UI
- 🔄 Backend integration ready
- 🛠 Easily scalable and maintainable

---

# 📸 Preview

> Dashboard screenshots, module previews, and GIF demonstrations will be added soon.

---

# 🚀 Features

## 📊 Dashboard

- KPI Cards
- Revenue Analytics
- Sales Overview
- Inventory Summary
- Profit & Loss Snapshot
- Low Stock Alerts
- Recent Orders
- Recent Activities
- Calendar Widget
- Quick Actions

---

## 🏢 Master Modules

- Country
- State
- City
- Company
- Branch
- Department
- Designation
- Employee
- Customer
- Supplier
- Product Category
- Product
- Warehouse
- Unit
- Tax
- Currency
- Bank
- Transport
- Expense Category
- Payment Mode

---

## 💼 Transaction Modules

- Quotation
- Sales Order
- Sales Invoice
- Purchase Order
- Purchase Invoice
- Delivery Challan
- Goods Receipt
- Stock Transfer
- Stock Adjustment
- Payment In
- Payment Out
- Expenses
- Sales Return
- Purchase Return

---

## 📦 Inventory

- Product Management
- Warehouse Management
- Stock Transfer
- Stock Adjustment
- Low Stock Alerts
- Barcode Ready
- Batch & Serial Number Ready

---

## 👨‍💼 Human Resources

- Employee Management
- Attendance
- Leave
- Payroll

---

## 🤝 CRM

- Leads
- Contacts
- Customer Management
- Follow-up Ready

---

## 💰 Finance

- Ledger
- Cash Book
- Bank Book
- Journal
- Profit & Loss
- Balance Sheet

---

## 📈 Reports

- Sales Reports
- Purchase Reports
- Inventory Reports
- Customer Reports
- Supplier Reports
- Employee Reports
- Dashboard Analytics

---

# 🛠 Tech Stack

### Frontend

- React 19
- React Router DOM
- JavaScript (ES6+)
- Bootstrap 5
- React Hook Form
- Context API
- Chart.js
- Axios
- React Icons

### Backend (Ready for Integration)

- Spring Boot
- Spring Security
- JWT Authentication
- REST APIs

### Database

- MySQL

### Cloud & DevOps

- AWS EC2
- AWS S3
- Docker
- Jenkins
- GitHub Actions

---

# 🏗 Project Architecture

```
src/
│
├── app/
├── assets/
├── components/
│   ├── ui/
│   ├── layouts/
│   └── common/
│
├── context/
├── features/
├── hooks/
├── routes/
├── services/
├── styles/
├── utils/
├── constants/
└── App.jsx
```

---

# 🧩 Core Architecture

NexusERP uses a **config-driven architecture** instead of creating separate CRUD pages for every module.

### Master Module Engine

A single reusable engine powers modules such as:

- Customer
- Supplier
- Product
- Employee
- Country
- State
- City
- Warehouse
- Department
- Designation

Adding a new module requires only a configuration object.

---

### Transaction Engine

A reusable transaction engine supports:

- Sales Orders
- Purchase Orders
- Invoices
- Payments
- Stock Transfers
- Goods Receipts

All transaction pages share the same reusable architecture.

---

# 📋 Built-in Features

- Add Record
- Edit Record
- Delete Record
- View Record
- Search
- Sorting
- Pagination
- Bulk Delete
- CSV Export
- Excel Export
- PDF Export
- Print Support
- Responsive Tables
- Validation
- Reusable Forms
- Reusable Modals
- Toast Notifications
- Confirmation Dialogs

---

# 🔐 Authentication

Demo Accounts

| Role | Email | Password |
|------|--------|----------|
| Administrator | admin@nexuserp.com | admin123 |
| Sales Manager | sales@nexuserp.com | sales123 |

Authentication is currently mocked and structured for seamless migration to a Spring Boot JWT backend.

---

# 🚀 Getting Started

Clone the repository

```bash
git clone https://github.com/your-username/nexuserp.git
```

Navigate to the project

```bash
cd nexuserp
```

Install dependencies

```bash
npm install
```

Start the development server

```bash
npm start
```

Create a production build

```bash
npm run build
```

Preview the production build

```bash
npm run preview
```

---

# 🌟 UI Features

- Modern Enterprise Dashboard
- Professional Sidebar Navigation
- Responsive Layout
- Sticky Navbar
- Breadcrumb Navigation
- Animated Components
- Clean Light Theme
- Blue & White Design System
- Smooth Transitions
- Mobile Friendly

---

# 📌 Roadmap

- Spring Boot Backend
- MySQL Integration
- JWT Authentication
- Role-Based Access Control
- Inventory Barcode Support
- Email Notifications
- File Uploads
- AWS Deployment
- Docker Support
- CI/CD Pipeline
- Multi-Company Support
- Multi-Branch Support
- Audit Logs
- Activity Logs

---

# 🤝 Contributing

Contributions, feature requests, and improvements are welcome.

1. Fork the repository
2. Create a new feature branch
3. Commit your changes
4. Push the branch
5. Open a Pull Request

---

# 📄 License

This project is licensed under the **MIT License**.

---

# 👨‍💻 Author

**Soumya Ranjan Sahoo**

Full Stack Developer

- Java
- Spring Boot
- React.js
- AWS
- MySQL

---

⭐ If you found this project helpful, please consider giving it a **Star** on GitHub.
