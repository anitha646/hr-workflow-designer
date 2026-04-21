import React, { useState } from 'react'
import { NODE_CONFIGS, WORKFLOW_TEMPLATES, NODE_COLOR } from '../../constants/nodeConfig'
import { useWorkflowStore } from '../../store/workflowStore'
import { NodeType } from '../../types'

export default function Sidebar() {
  const [tab, setTab] = useState<'nodes'|'templates'>('nodes')
  const { nodes, edges, loadTemplate, setWorkflowName } = useWorkflowStore()

  const nodeTypeCounts = NODE_CONFIGS.map(c => ({
    ...c,
    count: nodes.filter(n => n.type === c.type).length,
  }))

  const onDragStart = (e: React.DragEvent, type: NodeType) => {
    e.dataTransfer.setData('application/reactflow', type)
    e.dataTransfer.effectAllowed = 'move'
  }

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">⚡</div>
          <div>
            <h2>HR Workflow</h2>
            <p>Visual Designer</p>
          </div>
        </div>

        {/* Stats strip */}
        <div className="sidebar-stats">
          <div className="stat-pill"><span className="stat-num">{nodes.length}</span><span className="stat-lbl">nodes</span></div>
          <div className="stat-pill"><span className="stat-num">{edges.length}</span><span className="stat-lbl">edges</span></div>
        </div>
      </div>

      {/* Tabs */}
      <div className="sidebar-tabs">
        <button className={`stab ${tab==='nodes'?'stab-active':''}`} onClick={() => setTab('nodes')}>Nodes</button>
        <button className={`stab ${tab==='templates'?'stab-active':''}`} onClick={() => setTab('templates')}>Templates</button>
      </div>

      {tab === 'nodes' && (
        <>
          <div className="sidebar-section-title">Drag to canvas</div>
          <div className="sidebar-nodes">
            {nodeTypeCounts.map(c => (
              <div key={c.type} className="sidebar-node"
                draggable onDragStart={e => onDragStart(e, c.type)}
                style={{ borderLeftColor: c.color }}>
                <span className="sidebar-node-icon" style={{ background:`${c.color}20`, color:c.color }}>{c.icon}</span>
                <div style={{flex:1}}>
                  <p className="sidebar-node-label">{c.label}</p>
                  <p className="sidebar-node-desc">{c.description}</p>
                </div>
                {c.count > 0 && (
                  <span className="node-count-badge" style={{ background:`${c.color}25`, color:c.color }}>{c.count}</span>
                )}
              </div>
            ))}
          </div>
          <div className="sidebar-hint">
            <p>💡 <strong>Tip:</strong> Connect nodes by dragging from the <span style={{color:'#34d399'}}>bottom handle</span> to the <span style={{color:'#22d3ee'}}>top handle</span> of another node</p>
          </div>
        </>
      )}

      {tab === 'templates' && (
        <>
          <div className="sidebar-section-title">Pre-built workflows</div>
          <div className="template-list">
            {WORKFLOW_TEMPLATES.map(t => (
              <div key={t.id} className="template-card" onClick={() => { loadTemplate(t.nodes as any, t.edges as any); setWorkflowName(t.name) }}>
                <span className="template-icon">{t.icon}</span>
                <div>
                  <p className="template-name">{t.name}</p>
                  <p className="template-desc">{t.description}</p>
                </div>
                <span className="template-arrow">→</span>
              </div>
            ))}
          </div>
          <div className="sidebar-hint">
            <p>💡 Click a template to load it onto the canvas. You can then customize each node.</p>
          </div>
        </>
      )}

      <div className="sidebar-footer">
        <div className="legend">
          {NODE_CONFIGS.map(c => (
            <div key={c.type} className="legend-row">
              <span className="legend-dot" style={{background:c.color}} />
              <span>{c.label}</span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  )
}
