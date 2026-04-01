# Event Booking System (MVC)

Node.js + Express + MongoDB based Event Booking System using MVC pattern.

## Features
- User registration and login with JWT
- Password hashing using bcryptjs
- Role based access (admin/user)
- Event create, list, update, delete
- Event booking with seat availability checks
- CSV export for bookings
- Swagger docs
- Rate limiting on auth routes

## Project Structure

```bash
src/
 app.js
  config/
  controllers/
   auth/
   booking/
   event/
 docs/
 middlewares/
 models/
 routes/
 services/
 utils/


## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

## Environment Variables

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/event_booking_mvc
JWT_SECRET=yadavrohit2026P7
JWT_EXPIRES_IN=7d
```

## API Base URL

```bash
http://localhost:5000/api
```

## Main Endpoints

### Auth
- `POST /register`
- `POST /login`

### Events
- `GET /events?start=2023-12-01&end=2023-12-31&page=1&limit=10`
- `POST /events` (admin)
- `PUT /events/:id` (admin)
- `DELETE /events/:id` (admin)

### Bookings
- `POST /bookings`
- `GET /bookings/my`
- `GET /bookings/export` (admin)

## Sample Register Body

```json
{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "123456",
  "role": "admin"
}
```

## Sample Event Body

```json
{
  "name": "Node.js Workshop",
  "date": "2026-04-10T10:00:00.000Z",
  "capacity": 100
}
```

## Sample Booking Body

```json
{
  "eventId": "PUT_EVENT_ID_HERE",
  "seats": 1
}
```

## Swagger Docs
Open:

```bash
http://localhost:5000/api-docs
```

## Notes
- Only admins can manage events.
- Users and admins can view events.
- One user can make one booking per event in this version.
- `availableSeats` decreases automatically on booking.
