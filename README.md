# Library Management System

## 1. Project Overview

The Library Management System is a full-stack web application designed to simplify library operations. It allows users to browse books, manage reading lists, request books, track borrowing history, and reserve study spaces.

Librarians can manage borrowing requests, issue books, process returns, and monitor study-space bookings.

The application was developed using React, NestJS, PostgreSQL, and Prisma ORM.

## 2. Live Application

- **Frontend:** https://library-management-client-drab-ten.vercel.app
- **Backend API:** https://library-management-system1-jjzq.onrender.com
- **GitHub Repository:** https://github.com/jeptumdorcas423-code/library-management-system

## 3. Technologies Used

### Frontend
- React
- Vite
- JavaScript
- Axios
- React Router
- CSS

### Backend
- NestJS
- TypeScript
- Node.js
- Prisma ORM
- PostgreSQL
- JWT Authentication
- bcrypt

### Deployment
- Vercel – Frontend hosting
- Render – Backend hosting and PostgreSQL database

## 4. Main Features

### User Authentication
- User registration and login.
- JWT-based authentication.
- Role-based access control.
- Patron and Librarian roles.

### Book Catalogue
- Browse available books.
- Search and filter books.
- View book information and genres.

### Reading List
- Add books to a personal reading list.
- Remove books from the reading list.
- Save reading-list data using browser local storage.

### Borrowing Management
- Submit book borrowing requests.
- View borrowing history.
- Track borrowing request status.
- Librarians can approve or reject requests.
- Librarians can issue books and process returns.

### Fine Calculation
- Automatically calculate overdue fines based on the number of days a book is late.

### Study-Space Booking
- View available study spaces.
- Reserve study spaces.
- Prevent overlapping bookings for the same space.
- View and manage bookings.

## 5. Advanced Feature: Weekly Booking Calendar

The application includes a visual weekly calendar for study-space bookings.

The calendar displays bookings from Monday to Sunday, making it easier for users to understand availability and plan their study sessions.

This feature improves the usability of the study-space reservation system.

## 6. Database Design

The application uses PostgreSQL with Prisma ORM.

The database includes models for:

- User
- Genre
- Book
- BorrowRequest
- Space
- Booking

The application also uses enums to manage user roles, borrowing statuses, and booking statuses.

### Database Seeding

The database includes:
- 4 book genres.
- 15 sample books.
- 3 study spaces.

## 7. Installation and Setup

### Prerequisites

Install:
- Node.js
- npm
- PostgreSQL

### Backend Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/jeptumdorcas423-code/library-management-system.git
   ```

2. Navigate to the backend:

   ```bash
   cd library-management-system/api
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file and configure the database connection:

   ```env
   DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/library_db"
   JWT_SECRET="your_jwt_secret"
   ```

5. Run database migrations:

   ```bash
   npx prisma migrate dev
   ```

6. Seed the database:

   ```bash
   npx prisma db seed
   ```

7. Start the backend:

   ```bash
   npm run start:dev
   ```

The backend runs at:

`http://localhost:3000`

### Frontend Setup

Open another terminal and navigate to the frontend:

```bash
cd library-management-system/client
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:3000
```

Start the frontend:

```bash
npm run dev
```

The frontend runs at:

`http://localhost:5173`

## 8. Testing

The backend includes unit tests and end-to-end (e2e) tests to verify the application's functionality, security, and reliability.

### Unit Testing

Unit tests cover:
- Authentication
- Books
- Genres
- Borrowing requests
- Study-space bookings
- Fine calculation
- Authentication and authorization guards

**Unit test results:**
- Test suites passed: 13
- Tests passed: 14

### End-to-End Testing

End-to-end tests verify how different parts of the application work together.

The tests cover:
- Application availability.
- Successful patron login.
- Rejection of incorrect passwords.
- Authentication requirements.
- Role-based access control.
- Successful study-space booking.
- Prevention of overlapping bookings.
- Validation of booking times.

**E2E test results:**
- Test suites passed: 1
- Tests passed: 9
- Failed tests: 0

### Build Verification

- Backend build: Passed
- Frontend build: Passed
## 9. API Documentation

A Postman collection is available in:

`docs/postman_collection.json`

Import this collection into Postman to explore and test the API endpoints.

## 10. Project Objectives and SDG Alignment

The project supports **Sustainable Development Goal 4: Quality Education** by improving access to educational resources and providing tools for organizing study activities.

## 11. Security

- Passwords are hashed using bcrypt.
- JWT authentication protects restricted routes.
- Role-based authorization controls librarian operations.
- Environment variables are used to protect sensitive configuration.
- The `.env` file should never be committed to GitHub.

## 12. Author

Developed as an individual university software engineering project.
## Application Screenshots

### Homepage and Book Catalog
![Homepage](docs/screenshots/Homepage.png)

### User Login
![Login](docs/screenshots/Login.png)

### User Registration
![Registration](docs/screenshots/Registration.png)

### Reading List
![Reading List](docs/screenshots/Reading%20list.png)

### Borrowing History
![Borrowing History](docs/screenshots/Borrowing%20history.png)

### Space Booking Calendar
![Space Booking Calendar](docs/screenshots/Space-booking%20calendar.png)

### Librarian Dashboard
![Librarian Dashboard](docs/screenshots/Librarian%20dashboard.png)