# Audit Risk Analytics — Web Application

Public portfolio web version of the Marriott/Hilton audit-risk project.

- **Front end:** Next.js (`frontend/`)
- **Back end:** FastAPI (`backend/`)
- **Analysis period:** Marriott 2015–2025; Hilton peer comparison 2022–2025
- **Sources:** SEC EDGAR Company Facts (structured XBRL) and audited Form 10-K annual reports
- **Original analysis:** https://github.com/cortazar11/audit-risk-analytics

## Publish free of charge

### 1. Put this folder in a new GitHub repository

Suggested repository name: `audit-risk-analytics-web`.

### 2. Publish the FastAPI back end on Render

1. Sign in to Render with GitHub.
2. Choose **New → Blueprint** and select the repository. Render reads `render.yaml`.
3. Deploy the free web service.
4. Copy its public address, for example `https://audit-risk-analytics-api.onrender.com`.
5. Check `<address>/health` and `<address>/docs`.

Render free web services sleep after 15 minutes without traffic, so the first visit after a pause can take about a minute.

### 3. Publish the Next.js front end on Vercel

1. Sign in to Vercel with GitHub.
2. Choose **Add New → Project** and import the same repository.
3. Set **Root Directory** to `frontend`.
4. Add environment variable `API_URL` with the Render address from step 2 (no trailing slash).
5. Deploy.
6. Copy the public `*.vercel.app` address.

### 4. Connect the addresses

In Render, add environment variable `FRONTEND_URL` with the Vercel address (no trailing slash), then redeploy the API. The dashboard itself fetches server-side, so this is mainly for completeness and future browser calls.

## Run locally

Back end, from `backend/`:

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```

Front end, from `frontend/` in a second terminal:

```powershell
npm install
npm run dev
```

Open http://localhost:3000

## Limitations

Public information only; not a statutory audit or investment advice. Revenue includes cost-reimbursement revenue. Indicators identify audit-planning questions, not misstatement.
