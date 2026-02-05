import { WorkersCompInput } from '../logic/workersCompCalculations';

interface InputCardProps { inputs: WorkersCompInput; setInputs: React.Dispatch<React.SetStateAction<WorkersCompInput>>; }

export default function InputCard({ inputs, setInputs }: InputCardProps) {
    return (
        <div className="card">
            <div className="input-grid">
                <div className="input-group"><label>State Rate Tier</label>
                    <select value={inputs.stateTier} onChange={e => setInputs(prev => ({ ...prev, stateTier: e.target.value }))}>
                        <option value="low">Low-Cost State (TX, IN, VA, AR, UT)</option>
                        <option value="moderate">Moderate-Cost State (FL, OH, GA, TN, NC)</option>
                        <option value="high">High-Cost State (PA, MI, IL, WI, MO)</option>
                        <option value="very-high">Very High-Cost State (CA, NY, NJ, CT, AK)</option>
                    </select>
                </div>
                <div className="input-group"><label>Industry Risk Class</label>
                    <select value={inputs.industryClass} onChange={e => setInputs(prev => ({ ...prev, industryClass: e.target.value }))}>
                        <option value="office">Office / Clerical</option>
                        <option value="retail">Retail / Hospitality</option>
                        <option value="manufacturing">Manufacturing</option>
                        <option value="construction">Construction</option>
                        <option value="high-risk">High-Risk Industrial</option>
                    </select>
                </div>
                <div className="input-group"><label>Total Annual Payroll ($)</label><input type="number" min="0" step="10000" value={inputs.totalPayroll} onChange={e => setInputs(prev => ({ ...prev, totalPayroll: Number(e.target.value) }))} /></div>
                <div className="input-group"><label>Claims History</label>
                    <select value={inputs.claimsHistory} onChange={e => setInputs(prev => ({ ...prev, claimsHistory: e.target.value }))}>
                        <option value="clean">Clean (No Recent Claims)</option>
                        <option value="minor">Minor Claims History</option>
                        <option value="moderate">Moderate Claims History</option>
                        <option value="severe">Severe Claims History</option>
                    </select>
                </div>
                <div className="input-group"><label>Coverage Tier</label>
                    <select value={inputs.coverageTier} onChange={e => setInputs(prev => ({ ...prev, coverageTier: e.target.value }))}>
                        <option value="basic">Basic Coverage</option>
                        <option value="standard">Standard Coverage</option>
                        <option value="premium">Premium Coverage</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
