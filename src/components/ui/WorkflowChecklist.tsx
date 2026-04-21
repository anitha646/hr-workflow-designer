import React, { useState } from 'react'
import { useWorkflowStore } from '../../store/workflowStore'

export default function WorkflowChecklist() {
  const { nodes, edges, liveValidationErrors } = useWorkflowStore()
  const [collapsed, setCollapsed] = useState(false)

  const hasStart    = nodes.some(n => n.data.type === 'startNode')
  const hasEnd      = nodes.some(n => n.data.type === 'endNode')
  const hasMiddle   = nodes.some(n => !['startNode','endNode'].includes(n.data.type))
  const hasEdges    = edges.length > 0
  const noErrors    = liveValidationErrors.filter(e => e.severity === 'error').length === 0
  const isReady     = hasStart && hasEnd && hasEdges && noErrors && nodes.length >= 2

  const checks = [
    {
      label: 'Add a Start node',
      hint: '→ Drag green Start from sidebar',
      done: hasStart,
      icon: '▶',
    },
    {
      label: 'Add Task / Approval nodes',
      hint: '→ Drag purple Task or yellow Approval',
      done: hasMiddle,
      icon: '✦',
    },
    {
      label: 'Add an End node',
      hint: '→ Drag red End node from sidebar',
      done: hasEnd,
      icon: '■',
    },
    {
      label: 'Connect all nodes',
      hint: '→ Drag from ● bottom handle to ● top',
      done: hasEdges,
      icon: '🔗',
    },
    {
      label: 'Ready to simulate!',
      hint: '→ Click ▶ Run Simulation',
      done: isReady,
      icon: '🚀',
    },
  ]

  const doneCount = checks.filter(c => c.done).length
  const pct       = Math.round((doneCount / checks.length) * 100)
  const nextStep  = checks.find(c => !c.done)

  return (
    <div className={`checklist-panel ${collapsed ? 'checklist-collapsed' : ''}`}>
      {/* Header — always visible */}
      <div className="checklist-header" onClick={() => setCollapsed(v => !v)}>
        <div className="checklist-header-left">
          <span className="checklist-title">Progress</span>
          <span className="checklist-pct"
            style={{ color: pct === 100 ? 'var(--green)' : pct > 0 ? 'var(--cyan)' : 'var(--muted)' }}>
            {pct}%
          </span>
        </div>
        <span className="checklist-toggle">{collapsed ? '▲' : '▼'}</span>
      </div>

      {/* Progress bar — always visible */}
      <div className="checklist-bar">
        <div className="checklist-fill" style={{
          width: `${pct}%`,
          background: pct === 100
            ? 'linear-gradient(90deg,var(--green),#10d4a0)'
            : 'linear-gradient(90deg,var(--violet),var(--cyan))',
        }} />
      </div>

      {/* Steps — collapsible */}
      {!collapsed && (
        <>
          <div className="checklist-items">
            {checks.map((c, i) => (
              <div key={i} className={`ci ${c.done ? 'ci-done' : ''} ${!c.done && nextStep === c ? 'ci-next' : ''}`}>
                <div className="ci-check">
                  {c.done ? '✓' : <span style={{fontSize:9}}>{i+1}</span>}
                </div>
                <div className="ci-body">
                  <span className="ci-label">{c.label}</span>
                  {!c.done && nextStep === c && (
                    <span className="ci-hint">{c.hint}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Live error count badge */}
          {liveValidationErrors.filter(e => e.severity === 'error').length > 0 && (
            <div className="checklist-errors">
              {liveValidationErrors.filter(e => e.severity === 'error').map((e, i) => (
                <div key={i} className="cl-err">✕ {e.message}</div>
              ))}
            </div>
          )}

          {isReady && (
            <div className="checklist-ready">
              🎉 Workflow is ready — click Run Simulation!
            </div>
          )}
        </>
      )}
    </div>
  )
}
