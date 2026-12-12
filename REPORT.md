# Technical Report: Guided Project Planner

**Jyothika Battula**

Full Stack Developer Intern Application

## 1. Problem Statement

The existing contact page on cynbit.in asks visitors to provide their name, email, company, industry and a free-text message.

A visitor who is unsure about the services they need may find it difficult to describe their requirements. This can also result in vague enquiries that require additional clarification from the team.

This observation is based on reviewing the publicly accessible website. No analytics data was available to measure visitor drop-off or enquiry completion rates.

## 2. Proposed Improvement

I developed a Guided Project Planner that helps visitors communicate their project requirements through a structured process.

Visitors can:
- Select the type of service they require.
- Specify their project size.
- Choose their preferred timeline.
- View an estimated project roadmap dynamically.
- Submit their contact details and project description.
- Receive a unique reference ID after successful submission.

The goal is to make the enquiry process more informative and easier to complete.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Full-stack application framework |
| React | Interactive user interface |
| JavaScript | Application logic |
| Node.js | Server-side execution |
| PostgreSQL (Neon) | Persistent enquiry storage |
| CSS | Responsive styling |
| Git and GitHub | Version control and source code hosting |
| Vercel | Application deployment |

## 4. Implementation Details

### Frontend
The application provides a structured project enquiry form with service, project size and timeline selections. The roadmap updates dynamically based on the visitor's choices.

Form validation provides feedback for incomplete or invalid inputs.

### Backend
A Next.js API route (`POST /api/inquiry`) processes submitted enquiries.

The backend:
- Validates incoming form data.
- Rejects invalid submissions with appropriate HTTP status codes.
- Uses a honeypot field as a basic spam-prevention measure.
- Generates a unique reference ID for each successful request.
- Uses parameterised SQL queries to insert enquiry records into PostgreSQL.

### Database
Neon PostgreSQL stores submitted enquiries, including contact details, project requirements, reference ID and submission timestamp.

The application uses the `DATABASE_URL` environment variable to establish its database connection.

### Roadmap Estimation
The estimation logic is maintained in `lib/scope.js`. It uses predefined rules based on service type and project size to calculate an illustrative project timeline.

The same logic is reused by the frontend and backend to maintain consistency.

## 5. Testing and Results

The application was tested locally and after deployment.

| Test | Result |
|---|---|
| Service, size and timeline selection | Successful |
| Dynamic roadmap generation | Successful |
| Form validation | Successful |
| Valid enquiry submission | Successful |
| Unique reference ID generation | Successful |
| PostgreSQL record insertion | Verified |
| Live Vercel deployment | Successful |
| Live enquiry storage in Neon | Verified |

The final implementation provides a working flow from project selection to enquiry submission and persistent database storage.

**Live Demo:** https://cynbit-project-planner.vercel.app/

**GitHub Repository:** https://github.com/JyothikaBattula/cynbit-project-planner

## 6. Limitations and Future Improvements

- Project timeline estimates are illustrative placeholders and should be replaced with estimates approved by Cynbit.
- Rate limiting can be introduced to improve protection against repeated automated submissions.
- Email notifications can be added to acknowledge enquiries and notify the business team.
- An administrative dashboard could help the team view and manage submitted enquiries.
- Future evaluation should measure form completion rates and the quality of submitted enquiries.

## 7. Conclusion

The Guided Project Planner demonstrates how a structured enquiry experience can help visitors communicate their project requirements more clearly.

The prototype combines an interactive frontend, server-side validation and persistent PostgreSQL storage in a deployed full-stack application.

It provides a foundation that could be further customised based on Cynbit's actual business requirements and user feedback.