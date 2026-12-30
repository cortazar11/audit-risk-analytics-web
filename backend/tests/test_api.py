from fastapi.testclient import TestClient
from app.main import app
client=TestClient(app)
def test_health(): assert client.get("/health").json()=={"status":"ok"}
def test_2025():
 d=client.get("/api/marriott/indicators/2025").json(); assert d["revenue_usd_m"]==26186; assert d["dso_days"]==40.55
def test_peer(): assert {x["company"] for x in client.get("/api/peer-comparison").json()}=={"Marriott","Hilton"}
