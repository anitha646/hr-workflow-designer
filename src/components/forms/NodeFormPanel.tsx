import React from 'react'
import { useWorkflowStore } from '../../store/workflowStore'
import { StartForm, TaskForm, ApprovalForm, AutomatedStepForm, EndForm } from './AllForms'

export default function NodeFormPanel() {
  const selectedNode = useWorkflowStore(s => s.getSelectedNode())
  const selectNode   = useWorkflowStore(s => s.selectNode)
  if (!selectedNode) return null

  const renderForm = () => {
    switch (selectedNode.data.type) {
      case 'startNode':         return <StartForm         node={selectedNode as any} />
      case 'taskNode':          return <TaskForm          node={selectedNode as any} />
      case 'approvalNode':      return <ApprovalForm      node={selectedNode as any} />
      case 'automatedStepNode': return <AutomatedStepForm node={selectedNode as any} />
      case 'endNode':           return <EndForm           node={selectedNode as any} />
    }
  }

  return (
    <div className="form-panel">
      <div className="form-panel-header">
        <div>
          <h3>Configure Node</h3>
          <p className="form-panel-sub">Edit node properties</p>
        </div>
        <button className="icon-btn" onClick={() => selectNode(null)}>×</button>
      </div>
      <div className="form-panel-body">{renderForm()}</div>
    </div>
  )
}
