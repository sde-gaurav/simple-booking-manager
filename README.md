# Simple Booking Manager

A full-stack booking management application built with Node.js, Express, MongoDB, and React.

## Project Overview

This is a simple booking management system that allows users to create and view bookings. It demonstrates fundamental full-stack development concepts including REST API design, database integration, and modern frontend development.

## Tech Stack

### Backend

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - MongoDB object modeling
- **TypeScript** - Type safety

### Frontend

- **React** - UI library
- **Vite** - Build tool
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Axios** - HTTP client

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/booking-manager
```

4. Start the backend server:

```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## API Endpoints

- `POST /api/bookings` - Create a new booking
- `GET /api/bookings` - Fetch all bookings

## Folder Structure

```
booking-manager/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   └── bookingController.ts    # Business logic for bookings
│   │   ├── models/
│   │   │   └── Booking.ts              # MongoDB schema and model
│   │   ├── routes/
│   │   │   └── bookingRoutes.ts        # API route definitions
│   │   ├── __tests__/
│   │   │   └── booking.test.ts         # Basic tests
│   │   └── app.ts                      # Express server setup
│   ├── package.json
│   ├── tsconfig.json
│   ├── jest.config.js
│   ├── .env.example
│   └── render.yaml                     # Render deployment config
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.tsx              # Main layout wrapper
│   │   │   ├── LoadingSpinner.tsx      # Loading component
│   │   │   └── ErrorMessage.tsx        # Error display component
│   │   ├── pages/
│   │   │   ├── BookingList.tsx         # View all bookings
│   │   │   └── CreateBooking.tsx       # Create new booking form
│   │   ├── services/
│   │   │   └── api.ts                  # API client with axios
│   │   ├── types/
│   │   │   └── booking.ts              # TypeScript interfaces
│   │   ├── __tests__/
│   │   │   └── App.test.tsx            # Basic tests
│   │   ├── App.tsx                     # Main app component
│   │   ├── main.tsx                    # React entry point
│   │   └── index.css                   # Global styles with Tailwind
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── tsconfig.json
│   ├── .env.example
│   └── vercel.json                     # Vercel deployment config
├── .gitignore
└── README.md
```

## What I Learned

Building this project reinforced several key full-stack development concepts:

1. **REST API Design** - Creating clean, RESTful endpoints with proper HTTP methods and status codes
2. **Database Integration** - Using MongoDB with Mongoose for data persistence and schema validation
3. **Type Safety** - Implementing TypeScript across both frontend and backend for better code reliability
4. **Modern React** - Using functional components with hooks, React Router, and modern patterns
5. **Responsive Design** - Creating mobile-friendly layouts with Tailwind CSS utility classes
6. **Error Handling** - Implementing proper error handling and validation on both client and server
7. **Project Structure** - Organizing code with clean separation of concerns (MVC pattern)
8. **API Integration** - Using Axios for HTTP requests with proper error handling and loading states
9. **Form Validation** - Implementing both client-side and server-side validation for data integrity
10. **Development Workflow** - Setting up development environments, testing, and build processes

## Deployment

### Frontend (Vercel)

1. Push code to GitHub
2. Connect repository to Vercel
3. Set build command: `npm run build`
4. Set output directory: `dist`

### Backend (Render)

1. Push code to GitHub
2. Connect repository to Render
3. Set build command: `npm install && npm run build`
4. Set start command: `npm start`
5. Add environment variables in Render dashboard

## Future Enhancements

- User authentication
- Booking status management
- Date/time validation
- Email notifications
- Advanced filtering and search
