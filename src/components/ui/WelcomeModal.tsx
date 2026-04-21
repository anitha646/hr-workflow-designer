import React, { useState } from 'react'
import { useWorkflowStore } from '../../store/workflowStore'
import { WORKFLOW_TEMPLATES } from '../../constants/nodeConfig'

interface Props { onClose: () => void }

const STEPS = [
  { icon:'⬅', title:'Drag nodes from sidebar', desc:'Pick any node type from the left panel and drag it onto the canvas' },
  { icon:'🔗', title:'Connect the nodes', desc:'Drag from the bottom handle of one node to the top handle of the next' },
  { icon:'✏️', title:'Configure each node', desc:'Click any node to open its settings panel on the right side' },
  { icon:'▶', title:'Run Simulation', desc:'Click "Run Simulation" in the toolbar — you need Start + End nodes connected' },
]

export default function WelcomeModal({ onClose }: Props) {
  const [page, setPage] = useState(0)
  const { loadTemplate, setWorkflowName } = useWorkflowStore()

  const loadAndClose = (t: typeof WORKFLOW_TEMPLATES[0]) => {
    loadTemplate(t.nodes as any, t.edges as any)
    setWorkflowName(t.name)
    onClose()
  }

  return (
    <div className="modal-overlay">
      <div className="welcome-modal">
        <div className="welcome-top-bar" />

        {page === 0 && (
          <>
            <div className="welcome-hero">
              <div className="welcome-logo">⚡</div>
              <h1>HR Workflow Designer</h1>
              <p>Build, configure and simulate HR workflows visually — no code needed</p>
            </div>
            <div className="welcome-steps">
              {STEPS.map((s, i) => (
                <div className="welcome-step" key={i}>
                  <span className="ws-num">{i+1}</span>
                  <span className="ws-icon">{s.icon}</span>
                  <div>
                    <p className="ws-title">{s.title}</p>
                    <p className="ws-desc">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="welcome-footer">
              <button className="btn btn-ghost" onClick={onClose}>Skip — I know what I'm doing</button>
              <button className="btn btn-primary" onClick={() => setPage(1)}>Get Started →</button>
            </div>
          </>
        )}

        {page === 1 && (
          <>
            <div className="welcome-hero" style={{paddingBottom:8}}>
              <h2>How do you want to start?</h2>
              <p>Choose a ready-made template or build from scratch</p>
            </div>
            <div className="welcome-templates">
              {WORKFLOW_TEMPLATES.map(t => (
                <div key={t.id} className="wt-card" onClick={() => loadAndClose(t)}>
                  <span className="wt-icon">{t.icon}</span>
                  <div>
                    <p className="wt-name">{t.name}</p>
                    <p className="wt-desc">{t.description}</p>
                  </div>
                  <span className="wt-arrow">→</span>
                </div>
              ))}
              <div className="wt-card wt-blank" onClick={onClose}>
                <span className="wt-icon">🎨</span>
                <div>
                  <p className="wt-name">Blank Canvas</p>
                  <p className="wt-desc">Start from scratch</p>
                </div>
                <span className="wt-arrow">→</span>
              </div>
            </div>
            <div className="welcome-footer">
              <button className="btn btn-ghost" onClick={() => setPage(0)}>← Back</button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
