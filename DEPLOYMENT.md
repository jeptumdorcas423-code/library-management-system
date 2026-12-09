\# Deployment Guide



\## 1. Project Deployment Overview



The Library Management System is deployed using:



\- \*\*Render:\*\* Backend API hosting and PostgreSQL database.

\- \*\*Vercel:\*\* Frontend hosting.

\- \*\*GitHub:\*\* Source code repository.



\### Live Deployment Links



\- Frontend: https://library-management-client-drab-ten.vercel.app

\- Backend API: https://library-management-system1-jjzq.onrender.com

\- GitHub Repository: https://github.com/jeptumdorcas423-code/library-management-system



\## 2. Database Deployment – Render



The application uses a PostgreSQL database hosted on Render.



\### Deployment Steps



1\. Create a PostgreSQL database on Render.

2\. Configure the database name and credentials.

3\. Obtain the database connection URLs.

4\. Configure the backend to use the Render internal database URL through the `DATABASE\_URL` environment variable.

5\. Run Prisma migrations to create the database tables.

6\. Seed the database with sample genres, books, and study spaces.



\### Database Configuration



The backend requires:



```env

DATABASE\_URL=your\_render\_internal\_database\_url

```



The actual database credentials should be kept private and must not be committed to GitHub.



\## 3. Backend Deployment – Render



The backend was developed using NestJS, TypeScript, Prisma ORM, and PostgreSQL.



\### Deployment Steps



1\. Push the backend source code to GitHub.

2\. Create a new Web Service on Render.

3\. Connect the GitHub repository.

4\. Configure the backend root directory as `api`.

5\. Configure the build and start commands.

6\. Add the required environment variables.

7\. Deploy the service.



\### Environment Variables



Configure the following variables in the Render service:



```env

DATABASE\_URL=your\_render\_internal\_database\_url

JWT\_SECRET=your\_secure\_jwt\_secret

```



The application uses the configured environment variables to connect to PostgreSQL and manage authentication.



\### Backend Verification



After deployment, the backend was verified using its live API endpoint:



https://library-management-system1-jjzq.onrender.com



\## 4. Frontend Deployment – Vercel



The frontend was developed using React and Vite.



\### Deployment Steps



1\. Push the frontend source code to GitHub.

2\. Create a project on Vercel.

3\. Import the GitHub repository.

4\. Configure the frontend root directory as `client`.

5\. Configure the build command as `npm run build`.

6\. Configure the output directory as `dist`.

7\. Add the frontend environment variable.

8\. Deploy the application.



\### Environment Variable



```env

VITE\_API\_URL=https://library-management-system1-jjzq.onrender.com

```



This variable allows the frontend to communicate with the deployed backend API.



\## 5. Deployment Challenges and Resolutions



\### Database Configuration



The application required a correctly configured PostgreSQL connection.



\*\*Resolution:\*\* The Render PostgreSQL database was configured, and the backend was connected using the database's internal connection URL.



\### Production Database Seeding



The production database initially needed sample records to populate the book catalogue.



\*\*Resolution:\*\* The database was seeded with sample genres, books, and study spaces. The production catalogue was subsequently verified to contain 15 books.



\### Frontend API Configuration



The deployed frontend needed to communicate with the production backend rather than the local development server.



\*\*Resolution:\*\* The `VITE\_API\_URL` environment variable was configured with the deployed Render API address.



\### Book Catalogue Pagination



The initial frontend catalogue displayed fewer books than the total number available in the database.



\*\*Resolution:\*\* The frontend catalogue request was updated to retrieve up to 100 books per request, allowing all 15 seeded books to appear.



\## 6. Final Deployment Verification



The following deployment checks were completed:



\- Backend successfully deployed on Render.

\- PostgreSQL database configured on Render.

\- Frontend successfully deployed on Vercel.

\- Frontend successfully connected to the backend API.

\- Production database seeded successfully.

\- All 15 sample books verified in the production catalogue.

\- Backend and frontend builds passed.



\## 7. Security Considerations



\- Database credentials are stored in environment variables.

\- JWT secrets are configured outside the source code.

\- The `.env` file is excluded from GitHub using `.gitignore`.

\- Sensitive production credentials should never be included in documentation or committed to the repository.

