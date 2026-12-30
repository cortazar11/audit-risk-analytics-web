const API = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";
async function get(path){const r=await fetch(`${API}${path}`,{cache:"no-store"}); if(!r.ok) throw new Error(path); return r.json();}
const fmt=(n,d=0)=>Number(n).toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d});
export default async function Home(){
 let summary, peers, years;
 try{[summary,peers,years]=await Promise.all([get("/api/summary"),get("/api/peer-comparison"),get("/api/marriott/indicators?from_year=2020&to_year=2025")]);}
 catch{return <main className="wrap"><h1>Audit Risk Analytics</h1><p className="error">The FastAPI back end is not reachable. Start it first, then refresh this page.</p></main>}
 const x=summary.latest_indicators;
 const cards=[["Revenue (USD m)",fmt(x.revenue_usd_m)],["Operating cash flow (USD m)",fmt(x.operating_cash_flow_usd_m)],["Current ratio (current assets / current liabilities)",fmt(x.current_ratio,4)+"x"],["Working capital (USD m)",fmt(x.working_capital_usd_m)],["Debt & finance leases / CFO",fmt(x.debt_to_cfo,2)+"x"],["Interest coverage (operating income / interest expense)",fmt(x.interest_coverage,2)+"x"],["Distributions / CFO",fmt(x.distributions_to_cfo_pct,1)+"%"],["DSO (net receivables / revenue × 365)",fmt(x.dso_days,2)+" days"]];
 return <main className="wrap">
  <header><p className="eyebrow">Marriott 2015–2025 · Hilton peer comparison 2022–2025</p><h1>Audit Risk Analytics</h1><p className="lead">{summary.conclusion}</p><p>Sources: SEC EDGAR Company Facts (structured XBRL) and audited Form 10-K annual reports.</p></header>
  <section className="cards">{cards.map(([label,value])=><article className="card" key={label}><span>{label}</span><strong>{value}</strong></article>)}</section>
  <section><h2>Marriott versus Hilton — 2025</h2><div className="tableWrap"><table><thead><tr><th>Indicator</th>{peers.map(p=><th key={p.company}>{p.company}</th>)}</tr></thead><tbody>
  {[["Revenue (USD m)","revenue_usd_m",0],["Operating margin (operating income / revenue)","operating_margin_pct",1,"%"],["Cash conversion (operating cash flow / revenue)","cfo_to_revenue_pct",1,"%"],["Current ratio (current assets / current liabilities)","current_ratio",2,"x"],["Debt & finance leases / CFO","debt_to_cfo",2,"x"],["Interest coverage (operating income / interest expense)","interest_coverage",2,"x"],["Distributions / CFO ((dividends + buybacks) / CFO)","distributions_to_cfo_pct",1,"%"],["Receivables / revenue","receivables_to_revenue_pct",1,"%"]].map(([label,key,d,suffix=""])=> <tr key={key}><td>{label}</td>{peers.map(p=><td key={p.company}>{fmt(p[key],d)}{suffix}</td>)}</tr>)}
  </tbody></table></div></section>
  <section><h2>Marriott DSO trend (net receivables at 31 December / revenue during the year × 365)</h2>{years.map(y=><div className="barRow" key={y.year}><span>{y.year}</span><div className="bar" style={{width:`${y.dso_days/70*100}%`}}></div><b>{fmt(y.dso_days,1)} days</b></div>)}</section>
  <footer><p>Controls: {summary.controls.reconciliation_checks_passed} reconciliation checks passed · {summary.controls.manual_inputs_provenance_rows} provenance-register rows.</p><ul>{summary.limitations.map(z=><li key={z}>{z}</li>)}</ul><a href="https://github.com/cortazar11/audit-risk-analytics">View the project on GitHub</a></footer>
 </main>}
