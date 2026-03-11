# The Sales Insight Automator
**Engineer's Log**

## Overview
This is a secure, containerized Quick-Response Tool designed to ingest quarterly sales data (CSV/Excel), process it using an LLM (Google Gemini), and deliver a comprehensive executive summary via email.

## Tech Stack
- **Frontend**: React (Vite) + Tailwind CSS + Axios
- **Backend**: Node.js + Express
- **AI**: Groq API (`groq-sdk` using LLaMA 3.3 70B)
- **Email**: Nodemailer (SMTP)
- **DevOps**: Docker, Docker Compose, GitHub Actions

## Security Implementations ("Secured Endpoints")
1. **API Key Authentication**: A custom middleware (`requireApiKey`) ensures only authorized clients can access the `/api/analyze` endpoint using the `x-api-key` header.
2. **Rate Limiting**: Used `express-rate-limit` to restrict requests to 100 per 15 minutes per IP to prevent DoS API abuse.
3. **Helmet Header Security**: Used `helmet` to set various HTTP headers for enhanced security.
4. **CORS Policies**: Cross-Origin Resource Sharing is configured to strictly allow only the specified frontend origin in production.
5. **File Validation**: `multer` middleware checks file types to ensure only CSV/Excel are uploaded and implements a 10MB size limit.

## How to Run locally

### Prerequisites
- Docker and Docker Compose installed.

### Setup
1. Clone the repository.
2. Navigate to the `backend` directory and copy the `.env.example` to `.env`:
   ```bash
   cp backend/.env.example backend/.env
   ```
3. Update the `.env` file with your actual `GEMINI_API_KEY` and `SMTP` configurations. (If testing locally via Docker without emails, you can skip SMTP, but it will throw an error when sending. Ensure valid keys if full end-to-end is desired).

### Start using Docker
From the root directory (`the-sales-insight-automator`):
```bash
docker-compose up --build
```
- **Frontend** will be accessible at: http://localhost:5173
- **Backend Swagger API Docs** will be accessible at: http://localhost:3000/docs
