import React from 'react'
import { Handle, Position, NodeProps } from 'reactflow'
import { useWorkflowStore } from '../../store/workflowStore'
import { WorkflowNodeData } from '../../types'

interface Props extends NodeProps<WorkflowNodeData> {
  color: string; icon: string; subtitle?: string
  hasInput?: boolean; hasOutput?: boolean
}

export default function BaseNode({ id, data, selected, color, icon, subtitle, hasInput=true, hasOutput=true }: Props) {
  const deleteNode = useWorkflowStore(s => s.deleteNode)
  const title = 'title' in data ? data.title : 'endMessage' in data ? data.endMessage : ''

  return (
    <div className="base-node" style={{
      '--node-color': color,
      borderColor: selected ? color : 'transparent',
      boxShadow: selected ? `0 0 0 2px ${color}44, 0 8px 32px ${color}22` : undefined,
    } as any}>
      {hasInput && <Handle type="target" position={Position.Top} style={{ background: color, width:10, height:10, border:`2px solid #0d1829` }} />}

      <div className="base-node-header" style={{ background:`${color}18`, borderBottom:`1px solid ${color}30` }}>
        <span className="base-node-icon" style={{ background:`${color}25`, color }}>{icon}</span>
        <span className="base-node-type" style={{ color }}>{subtitle}</span>
        <button className="base-node-delete" onClick={e => { e.stopPropagation(); deleteNode(id) }}>×</button>
      </div>

      <div className="base-node-body">
        <p className="base-node-title">{title || <span className="placeholder">Untitled</span>}</p>
      </div>

      {hasOutput && <Handle type="source" position={Position.Bottom} style={{ background: color, width:10, height:10, border:`2px solid #0d1829` }} />}
    </div>
  )
}
