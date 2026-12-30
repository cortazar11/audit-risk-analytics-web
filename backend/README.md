# Audit Risk Analytics — FastAPI prototype

Small back-end prototype for Miguel's Marriott/Hilton audit-risk project. It serves already checked indicators as JSON for a future Next.js front end.

## Run on Windows PowerShell

From this `backend` folder:

```powershell
py -m venv .venv
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```

Open:

- API home: http://127.0.0.1:8000/
- Interactive documentation: http://127.0.0.1:8000/docs
- Marriott indicators: http://127.0.0.1:8000/api/marriott/indicators
- 2025 only: http://127.0.0.1:8000/api/marriott/indicators/2025
- Marriott versus Hilton: http://127.0.0.1:8000/api/peer-comparison
- Summary: http://127.0.0.1:8000/api/summary

Stop the server with `Ctrl + C`.

## Test

```powershell
python -m pytest -q
```

## Scope and limitations

This prototype uses checked project data stored in `app/data.json`; it does not download live SEC data yet. Public-information analysis only: not a statutory audit, assurance or investment advice. Indicators identify audit-planning questions, not misstatement.
