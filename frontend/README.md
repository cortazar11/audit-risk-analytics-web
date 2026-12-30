# Audit Risk Analytics — Next.js front end

Small dashboard that reads the local FastAPI back end.

## Run on Windows PowerShell

First keep the FastAPI back end running in its own terminal. Then, from this `frontend` folder in a second PowerShell terminal:

```powershell
npm install
npm run dev
```

Open http://localhost:3000

The front end expects FastAPI at `http://127.0.0.1:8000`. To use another address, create `.env.local` containing:

```text
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
```

Stop either server with `Ctrl + C` in its terminal.
