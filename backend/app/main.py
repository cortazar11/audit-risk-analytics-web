import json
import os
from pathlib import Path
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware

DATA = json.loads((Path(__file__).with_name("data.json")).read_text(encoding="utf-8"))
app = FastAPI(title="Audit Risk Analytics API", version="0.1.0", description="Prototype API for the Marriott/Hilton audit-risk project. Indicators identify audit-planning questions; they are not evidence of misstatement.")
app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:3000", os.getenv("FRONTEND_URL", "")], allow_methods=["GET"], allow_headers=["*"])

@app.get("/")
def root():
    return {"name":"Audit Risk Analytics API","version":"0.1.0","docs":"/docs","github":"https://github.com/cortazar11/audit-risk-analytics"}

@app.get("/health")
def health(): return {"status":"ok"}

@app.get("/api/marriott/indicators")
def marriott_indicators(from_year: int = Query(2015, ge=2015, le=2025), to_year: int = Query(2025, ge=2015, le=2025)):
    if from_year > to_year: raise HTTPException(400, "from_year cannot be after to_year")
    return [x for x in DATA["marriott_indicators"] if from_year <= x["year"] <= to_year]

@app.get("/api/marriott/indicators/{year}")
def marriott_year(year:int):
    for x in DATA["marriott_indicators"]:
        if x["year"] == year: return x
    raise HTTPException(404, "Year not available")

@app.get("/api/peer-comparison")
def peer_comparison(): return DATA["peer_comparison_2025"]

@app.get("/api/summary")
def summary():
    latest = DATA["marriott_indicators"][-1]
    return {"company":"Marriott International","latest_year":latest["year"],"conclusion":"Operationally cash-generative, but deliberately leveraged; liquidity depends on operating cash flow and refinancing access.","latest_indicators":latest,"controls":{"reconciliation_checks_passed":13,"manual_inputs_provenance_rows":15},"limitations":["Public information only; not a statutory audit or investment advice.","Revenue includes cost-reimbursement revenue.","Indicators identify questions, not misstatement."]}
