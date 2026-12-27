<<<<<<< HEAD
# CloudWise — Problem 2

**Project overview:** CloudWise recommends cloud service and deployment models, compares simulated monthly costs, and models 24-hour elastic scaling.

## 1. Project overview
- Project name: CloudWise
- Student name: [YOUR FULL NAME]
- University roll number: [YOUR ROLL NUMBER]
- Problem chosen: 2 — CloudWise
- Summary: CloudWise advises cloud models, estimates fictional ABES costs and simulates elastic scaling.

## 2. System parameters
All fixed values are in `config/system.ts`:
- Target utilisation: 70% per instance
- Minimum instances: 1 at every hour
- Scale-up delay: 1 hour
- Monthly period: 720 hours / 30 days
- Fictional rate card: IaaS Small ₹4/hour (100 req/s), Medium ₹8/hour (200 req/s), Large ₹16/hour (400 req/s), PaaS ₹6/hour (150 req/s), SaaS ₹150/user/month, storage ₹2/GB-month, data-out ₹5/GB, reserved IaaS 40% discount, on-prem server ₹2,40,000 over 36 months plus ₹3,000/month upkeep.

## 3. Technical architecture
- Frontend: Next.js React UI, hosted on Vercel (PaaS).
- Backend: Next.js Route Handlers / serverless API, hosted on Vercel (PaaS).
- Database: Neon Postgres serverless, stores scenarios as JSONB (DBaaS/PaaS).
- Object storage: Not required.
- The application is stateless; scenario data is persisted in Postgres, not server memory.

## 4. Proof of zero cost
Use only the free tiers listed in the hackathon statement. No credit/debit card should be entered and no paid plan should be started. Add screenshots of your actual platform free-tier settings before submission. This repository itself does not verify your billing status.

## 5. Scaling to 800 users
The frontend is served through the hosting platform's edge/CDN layer. API requests run as serverless functions and can scale horizontally within the provider's free-tier limits. The database connection uses Neon serverless. Under a sudden spike, database connection/query limits or free-tier compute/concurrency quotas may become the first bottleneck. Caching repeated reads, indexing scenario IDs, rate limiting and load testing are sensible next steps. The simulator models workload capacity, not actual hosting-provider concurrency.

## 6. Setup and API
Requirements: Node.js 20+ and a Neon Postgres database (for scenario persistence).

```bash
npm install
cp .env.example .env.local
# Set DATABASE_URL and ROLL_NO in .env.local
npm run dev
```
Open `http://localhost:3000`.

Environment variables:
- `DATABASE_URL`: Neon Postgres connection string.
- `ROLL_NO`: university roll number shown by `/api/health`.

Endpoints:
- `GET /api/health` — live health status, roll number, problem number and commit.
- `POST /api/estimate` — accepts workload JSON and returns recommendation, full cost breakdown and simulator result.
- `GET /api/scenarios` — list saved scenarios.
- `POST /api/scenarios` — save a scenario; returns its ID.
- `GET /api/scenarios/{id}` — retrieve a saved scenario.
- `GET /scenario/{id}` — shareable scenario page.

Example request:
```json
{
  "name": "College ERP",
  "users": 800,
  "traffic": [12,10,8,7,8,18,45,95,150,190,210,205,180,160,170,195,220,200,145,90,55,35,22,15],
  "storageGb": 100,
  "dataOutGb": 250,
  "needsOsControl": false,
  "dataOnCampus": false
}
```

## 7. Important links
- Live demo: [ADD VERCEL URL]
- Health: [ADD VERCEL URL]/api/health
- GitHub repository: [ADD REPOSITORY URL]
- Demo video: [ADD 2–3 MINUTE VIDEO URL]

## 8. Declaration
This project is a starter implementation. Review, test, customise, and understand every part before submitting. Declare the AI tools you used in accordance with the hackathon rules. Replace all placeholders with your own information and ensure your submission accurately describes your own work.
=======
# CloudWise
>>>>>>> 63ae144ce6396f9bf148b779d37eb61f49ad3d0e
