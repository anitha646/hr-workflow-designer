import React, { useState } from 'react'
import { useWorkflowStore } from '../../store/workflowStore'
import { useSimulation } from '../../hooks/useSimulation'

export default function Toolbar() {
  const {
    nodes, resetCanvas, liveValidationErrors,
    workflowName, setWorkflowName,
    currentEmployee, setShowLoginModal, setEmployee,
    setShowWelcome,
  } = useWorkflowStore()
  const { openSandbox, runSimulation, isSimulating } = useSimulation()
  const [editing, setEditing] = useState(false)
  const [nameVal, setNameVal] = useState(workflowName)

  const errorCount = liveValidationErrors.filter(e => e.severity === 'error').length
  const warnCount  = liveValidationErrors.filter(e => e.severity === 'warning').length
  const isReady    = nodes.length >= 2 && errorCount === 0

  const handleSimulate = () => {
    if (!currentEmployee) { setShowLoginModal(true); return }
    openSandbox(); runSimulation()
  }

  const handleExport = () => {
    const { nodes, edges, workflowName } = useWorkflowStore.getState()
    const blob = new Blob([JSON.stringify({ workflowName, exportedAt: new Date().toISOString(), nodes, edges }, null, 2)], { type:'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `${workflowName.replace(/\s+/g,'_')}.json`
    a.click()
  }

  const commitName = () => {
    setWorkflowName(nameVal.trim() || 'My Workflow')
    setEditing(false)
  }

  return (
    <div className="toolbar">
      <div className="toolbar-left">
        {/* Brand */}
        <div className="toolbar-brand" title="HR Workflow Designer">⚡</div>

        {/* Editable workflow name */}
        {editing ? (
          <input
            className="toolbar-name-input"
            value={nameVal}
            autoFocus
            onChange={e => setNameVal(e.target.value)}
            onBlur={commitName}
            onKeyDown={e => { if (e.key === 'Enter') commitName(); if (e.key === 'Escape') setEditing(false) }}
          />
        ) : (
          <span className="toolbar-title" onClick={() => { setNameVal(workflowName); setEditing(true) }}
            title="Click to rename">
            {workflowName}
            <span className="edit-icon"> ✎</span>
          </span>
        )}

        {/* Status badges */}
        <div className="toolbar-badges">
          <span className="toolbar-badge">{nodes.length} node{nodes.length !== 1 ? 's' : ''}</span>
          {errorCount > 0 && (
            <span className="toolbar-badge badge-error" title="Workflow has errors">
              ✕ {errorCount} error{errorCount > 1 ? 's' : ''}
            </span>
          )}
          {errorCount === 0 && warnCount > 0 && (
            <span className="toolbar-badge badge-warn" title="Workflow has warnings">
              ⚠ {warnCount} warning{warnCount > 1 ? 's' : ''}
            </span>
          )}
          {isReady && errorCount === 0 && warnCount === 0 && nodes.length >= 2 && (
            <span className="toolbar-badge badge-ready">✓ Ready</span>
          )}
        </div>
      </div>

      <div className="toolbar-right">
        {/* Employee */}
        {currentEmployee ? (
          <button className="btn btn-ghost emp-btn" onClick={() => setEmployee(null)} title="Logout">
            <span className="emp-btn-avatar">{currentEmployee.avatar}</span>
            {currentEmployee.name.split(' ')[0]}
            <span className="emp-logout-label">· Logout</span>
          </button>
        ) : (
          <button className="btn btn-outline-cyan" onClick={() => setShowLoginModal(true)}>
            🔐 Login
          </button>
        )}

        <div className="toolbar-divider" />

        <button className="btn btn-ghost" onClick={() => setShowWelcome(true)} title="Show tutorial">
          🎓 Tutorial
        </button>
        <button className="btn btn-ghost" onClick={handleExport} disabled={nodes.length === 0} title="Export as JSON">
          ⬇ Export
        </button>
        <button className="btn btn-ghost danger-btn" onClick={resetCanvas} disabled={nodes.length === 0} title="Clear canvas">
          ✕ Clear
        </button>

        <div className="toolbar-divider" />

        <button
          className={`btn ${isReady ? 'btn-primary' : 'btn-primary btn-disabled-look'}`}
          onClick={handleSimulate}
          disabled={isSimulating || nodes.length === 0}
          title={!currentEmployee ? 'Login required to simulate' : isReady ? 'Run simulation' : 'Fix errors first'}
        >
          {isSimulating
            ? <><span className="btn-spinner" /> Running...</>
            : isReady ? '▶ Run Simulation' : '▶ Run Simulation'
          }
        </button>
      </div>
    </div>
  )
}
