import { WorkersCompResult } from '../logic/workersCompCalculations';
interface ResultsPanelProps { result: WorkersCompResult; }
const fmt = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
export default function ResultsPanel({ result }: ResultsPanelProps) {
    return (
        <div className="results-panel">
            <h2>Estimated Workers Comp Insurance Cost</h2>
            <div className="hero-number">{fmt(result.totalCostLow)} – {fmt(result.totalCostHigh)}</div>
            <div className="hero-label">Annual workers compensation premium estimate</div>
            <div className="secondary-results">
                <div className="secondary-stat"><div className="stat-value">${result.costPer100Low.toFixed(2)} – ${result.costPer100High.toFixed(2)}</div><div className="stat-label">Per $100 Payroll</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.riskAdjustmentLow)}</div><div className="stat-label">Risk Adj. (Low)</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.riskAdjustmentHigh)}</div><div className="stat-label">Risk Adj. (High)</div></div>
            </div>
        </div>
    );
}
