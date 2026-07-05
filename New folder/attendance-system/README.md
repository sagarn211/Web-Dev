# RFID Attendance System (Full-stack)

A real-time attendance tracking system using RFID cards, with separate admin and student dashboards.

## Features
- Real-time attendance updates via Socket.IO
- Role-based access (admin/student)
- RFID card management
- Student attendance history
- Device integration support (ESP32)
- JWT authentication

## Requirements
- Node.js (16+)
- MongoDB (local or Atlas)

## Setup
1. Clone project and cd into it:
   ```bash
   git clone [repo-url]
   cd attendance-system
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   Create a `.env` file with:
   ```
   MONGO_URI=mongodb://localhost:27017/attendance
   JWT_SECRET=your-secret-key
   ADMIN_EMAIL=admin@example.com
   ADMIN_PASS=admin123
   ```

4. Seed admin user:
   ```bash
   npm run seed
   ```

5. Start server:
   ```bash
   npm start
   ```

6. Access the application:
   - Open browser: http://localhost:3000/login.html
   - Default admin credentials (if not changed in .env):
     - Email: admin@example.com
     - Password: admin123

## Device Integration (ESP32)

To integrate RFID reader devices:

1. Endpoint: POST http://[server]:3000/api/attendance
2. Headers:
   ```
   Content-Type: application/json
   x-device-key: key-abc-123
   ```
3. Request body:
   ```json
   {
     "uid": "RFID-card-uid",
     "name": "Optional card holder name",
     "deviceId": "reader-device-id"
   }
   ```

## Architecture
- Backend: Node.js + Express + MongoDB + Socket.IO
- Frontend: HTML + Tailwind CSS
- Auth: JWT-based with role support
- Real-time: WebSocket updates for attendance events

## Notes
- This is a starting project. Before production deployment:
  - Implement proper input validation
  - Add rate limiting
  - Use secure headers
  - Configure CORS properly
  - Enable HTTPS
  - Harden authentication
  - Add proper error logging
