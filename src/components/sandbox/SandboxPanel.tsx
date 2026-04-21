import React from 'react'
import { useSimulation } from '../../hooks/useSimulation'
import { useWorkflowStore } from '../../store/workflowStore'
import { SimulationStep } from '../../types'

const S_COLOR: Record<string,string> = { success:'#34d399', warning:'#fbbf24', error:'#f87171' }
const S_ICON:  Record<string,string> = { success:'✓', warning:'⚠', error:'✕' }

// Maps each error message to a precise fix instruction
const FIX_HINTS: Record<string, { text: string; icon: string }> = {
  'Workflow needs a Start node':        { icon:'▶', text:'Drag the green Start node from the sidebar onto the canvas' },
  'Workflow needs an End node':         { icon:'■', text:'Drag the red End node from the sidebar onto the canvas' },
  'Only one Start node allowed':        { icon:'🗑', text:'Hover the extra Start node → click the × button to delete it' },
  'Workflow contains a cycle — remove the loop': { icon:'✂', text:'Find the edge creating the loop and click it → press Delete' },
}

function getDisconnectHint(msg: string) {
  return { icon:'🔗', text:`Select "${msg.replace('" is disconnected','').replace('"','')}" → drag from its bottom ● to connect to another node` }
}

function StepRow({ step, index }: { step: SimulationStep; index: number }) {
  const c = S_COLOR[step.status]
  return (
    <div className="step-row" style={{ animationDelay:`${index * 65}ms` }}>
      <div className="step-icon" style={{ background:`${c}22`, color:c, border:`1px solid ${c}44` }}>
        {S_ICON[step.status]}
      </div>
      <div className="step-content">
        <p className="step-title">{step.title}</p>
        <p className="step-message">{step.message}</p>
      </div>
      <span className="step-type-badge" style={{ color:c, background:`${c}15` }}>
        {step.nodeType.replace('Node','')}
      </span>
    </div>
  )
}

export default function SandboxPanel() {
  const { closeSandbox, simulationResult, isSimulating, runSimulation } = useSimulation()
  const { liveValidationErrors } = useWorkflowStore()

  const errors   = liveValidationErrors.filter(e => e.severity === 'error')
  const warnings = liveValidationErrors.filter(e => e.severity === 'warning')
  const hasErrors = errors.length > 0

  return (
    <div className="modal-overlay" onClick={closeSandbox}>
      <div className="sandbox-panel" onClick={e => e.stopPropagation()}>
        <div className="sandbox-top-bar" />

        <div className="sandbox-header">
          <div>
            <h3>🚀 Workflow Simulation</h3>
            <p className="sandbox-subtitle">Step-by-step execution log</p>
          </div>
          <button className="icon-btn" onClick={closeSandbox}>×</button>
        </div>

        {/* ERRORS WITH FIX HINTS */}
        {errors.length > 0 && (
          <div className="sandbox-issues">
            <div className="issues-label">⚠ Fix these issues to run:</div>
            {errors.map((e, i) => {
              const hint = FIX_HINTS[e.message] ?? getDisconnectHint(e.message)
              return (
                <div key={i} className="issue-card issue-error">
                  <div className="issue-top">
                    <span className="issue-icon-badge">{hint.icon}</span>
                    <span className="issue-title">{e.message}</span>
                  </div>
                  <div className="issue-fix">👉 {hint.text}</div>
                </div>
              )
            })}
          </div>
        )}

        {/* WARNINGS WITH FIX HINTS */}
        {warnings.length > 0 && (
          <div className="sandbox-issues">
            {warnings.map((w, i) => {
              const hint = getDisconnectHint(w.message)
              return (
                <div key={i} className="issue-card issue-warn">
                  <div className="issue-top">
                    <span className="issue-icon-badge">{hint.icon}</span>
                    <span className="issue-title">{w.message}</span>
                  </div>
                  <div className="issue-fix">👉 {hint.text}</div>
                </div>
              )
            })}
          </div>
        )}

        {/* BODY */}
        <div className="sandbox-body">
          {isSimulating && (
            <div className="sandbox-loading">
              <div className="pulse-rings">
                <div className="pulse-ring" />
                <div className="pulse-ring delay1" />
                <div className="pulse-ring delay2" />
              </div>
              <p>Simulating your workflow...</p>
            </div>
          )}

          {!isSimulating && hasErrors && (
            <div className="sandbox-empty">
              <p style={{fontSize:32,marginBottom:10}}>🔧</p>
              <p>Fix the issues above, then click <strong>Run Again</strong></p>
            </div>
          )}

          {!isSimulating && !hasErrors && !simulationResult && (
            <div className="sandbox-empty">
              <p style={{fontSize:32,marginBottom:10}}>✅</p>
              <p>Workflow looks good! Click <strong>Run Simulation</strong> to execute.</p>
            </div>
          )}

          {!isSimulating && simulationResult && (
            <>
              <div className="sim-summary-bar" style={{
                background: simulationResult.success ? '#34d39918':'#f8717118',
                borderColor: simulationResult.success ? '#34d39966':'#f8717166',
                color: simulationResult.success ? '#34d399':'#f87171',
              }}>
                <span>{simulationResult.success ? '✓ All steps executed successfully' : '✕ Completed with issues'}</span>
                <span className="sim-duration">{simulationResult.duration}ms · {simulationResult.steps.length} steps</span>
              </div>

              {simulationResult.errors.map((e, i) => (
                <div key={i} className="issue-card issue-error" style={{marginBottom:4}}>
                  <span>{e}</span>
                </div>
              ))}

              <div className="step-list">
                {simulationResult.steps.map((step, i) => (
                  <StepRow key={step.nodeId} step={step} index={i} />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="sandbox-footer">
          <button className="btn btn-ghost" onClick={closeSandbox}>Close</button>
          <button className="btn btn-primary" onClick={runSimulation} disabled={isSimulating || hasErrors}>
            {isSimulating ? <><span className="btn-spinner" /> Running...</> : '▶ Run Simulation'}
          </button>
        </div>
      </div>
    </div>
  )
}
