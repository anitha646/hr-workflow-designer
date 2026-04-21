import React, { useState } from 'react'
import { useWorkflowStore } from '../../store/workflowStore'
import { Employee } from '../../types'

const EMPLOYEES: Record<string, Employee> = {
  'EMP001': { id:'EMP001', name:'Anitha R',    role:'HR Manager',         department:'Human Resources', email:'anitha@company.com',  avatar:'A' },
  'EMP002': { id:'EMP002', name:'Ravi Kumar',  role:'Senior Engineer',    department:'Engineering',     email:'ravi@company.com',    avatar:'R' },
  'EMP003': { id:'EMP003', name:'Priya S',     role:'HR Business Partner',department:'HR',              email:'priya@company.com',   avatar:'P' },
  'EMP004': { id:'EMP004', name:'Karthik M',   role:'Director',           department:'Operations',      email:'karthik@company.com', avatar:'K' },
  'EMP005': { id:'EMP005', name:'Deepa N',     role:'Team Lead',          department:'Product',         email:'deepa@company.com',   avatar:'D' },
}

export default function LoginModal({ onClose }: { onClose: () => void }) {
  const [empId, setEmpId] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [found, setFound] = useState<Employee | null>(null)
  const { setEmployee } = useWorkflowStore()

  const lookup = async () => {
    if (!empId.trim()) { setError('Please enter your Employee ID'); return }
    setLoading(true); setError('')
    await new Promise(r => setTimeout(r, 600))
    const emp = EMPLOYEES[empId.toUpperCase().trim()]
    if (!emp) { setError('Not found. Try: EMP001 – EMP005'); setLoading(false); return }
    setFound(emp); setLoading(false)
  }

  const confirm = () => { if (found) { setEmployee(found); onClose() } }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <div className="modal-glow" />

        <div className="modal-header">
          <div className="modal-icon-wrap">🔐</div>
          <div>
            <h2>Employee Verification</h2>
            <p>Enter your ID to access workflow designer</p>
          </div>
          <button className="icon-btn modal-close" onClick={onClose}>×</button>
        </div>

        {!found ? (
          <>
            <div className="modal-body">
              <div className="field">
                <label className="field-label">Employee ID</label>
                <input className="form-input modal-input" placeholder="EMP001" value={empId}
                  autoFocus
                  onChange={e => { setEmpId(e.target.value); setError('') }}
                  onKeyDown={e => e.key==='Enter' && lookup()} />
                {error && <p className="modal-error">⚠ {error}</p>}
              </div>
              <div className="demo-ids">
                <p className="field-hint" style={{marginBottom:6}}>Demo accounts:</p>
                <div className="demo-id-list">
                  {Object.values(EMPLOYEES).map(e => (
                    <button key={e.id} className="demo-chip" onClick={() => { setEmpId(e.id); setError('') }}>
                      <span className="chip-avatar">{e.avatar}</span>
                      <span>{e.id}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
              <button className="btn btn-primary" onClick={lookup} disabled={loading}>
                {loading ? <><span className="btn-spinner"/>Verifying...</> : 'Verify →'}
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="modal-body">
              <div className="emp-card">
                <div className="emp-card-av" style={{background:`linear-gradient(135deg, #6366f1, #06b6d4)`}}>{found.avatar}</div>
                <div className="emp-card-info">
                  <p className="emp-card-name">{found.name}</p>
                  <p className="emp-card-role">{found.role}</p>
                  <p className="emp-card-dept">{found.department}</p>
                  <p className="emp-card-email">{found.email}</p>
                </div>
                <span className="verified-badge">✓ Verified</span>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setFound(null)}>← Back</button>
              <button className="btn btn-primary" onClick={confirm}>Continue as {found.name.split(' ')[0]} →</button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
