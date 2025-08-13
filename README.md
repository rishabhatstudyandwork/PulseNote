<<<<<<< HEAD
# PulseNote (Starter MERN)

Soothing, production-friendly Tele‑Health starter with:
- Auth (JWT), Doctor profiles & search
- Booking (basic), Secure chat (Socket.IO)
- Soothing theme (Tailwind + CSS variables)

## Quick start

### 1) Backend
```bash
cd server
cp .env.example .env
# edit MONGODB_URI (Atlas) + WEB_ORIGIN (http://localhost:5173)
npm i
npm run dev
```
Seed example doctor:
```bash
npm run seed:doctor
```
Health check: `GET http://localhost:4000/api/health`

### 2) Frontend
```bash
cd client
cp .env.example .env
npm i
npm run dev
```
Login quickly with seeded doctor:
- **Email:** asha@example.com
- **Password:** doctor123

Or register a new patient and book.

## Next steps
- Add diary (vitals) pages and charts
- Role-based dashboards (doctor/admin)
- PDF visit summary
- Payments (Razorpay) for telehealth

## License
MIT
=======
# PulseNote
PulseNote — Tele‑Health &amp; Personal Health Diary Book clinic slots, secure chat, upload prescriptions/reports, track vitals, and export a “visit summary” PDF. Roles: Patient / Doctor / Admin. (Great match for your healthcare internship theme.)
>>>>>>> bce2a4ae9279ec2a6778a80e81b6dae7002a5de6
