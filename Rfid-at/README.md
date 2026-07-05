# RFID Attendance System

A web-based attendance tracking system using RFID cards.

## Features

- RFID card-based attendance marking
- Student and admin dashboards
- Real-time attendance tracking
- Course and lecture management
- Attendance statistics and reports

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a .env file with the following variables:
```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=3000
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=adminpassword
```

3. Seed the admin user:
```bash
npm run seed
```

4. Start the server:
```bash
npm start
```

For development:
```bash
npm run dev
```

## API Endpoints

### Authentication
- POST /api/auth/login - Login user

### Cards Management
- GET /api/cards - Get all cards (admin only)
- POST /api/cards - Register new card (admin only)
- PATCH /api/cards/:id - Deactivate card (admin only)

### Lectures Management
- GET /api/lectures - Get all lectures
- POST /api/lectures - Create new lecture (admin only)
- PUT /api/lectures/:id - Update lecture (admin only)
- DELETE /api/lectures/:id - Delete lecture (admin only)

### Attendance Management
- POST /api/attendance/rfid - Mark attendance using RFID
- POST /api/attendance/manual - Manual attendance marking

### Student Dashboard
- GET /api/dashboard/attendance-history - Get student's attendance history
- GET /api/dashboard/attendance-stats - Get student's attendance statistics

## Technologies Used

- Backend:
  - Node.js
  - Express.js
  - MongoDB with Mongoose
  - JWT for authentication

- Frontend:
  - HTML5
  - Bootstrap 5
  - Vanilla JavaScript

## Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control
- RFID card validation