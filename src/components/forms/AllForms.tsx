import React, { useEffect, useState } from 'react'
import { useWorkflowStore } from '../../store/workflowStore'
import { Input, Textarea, Select, Toggle, KVEditor } from './FormFields'
import { getAutomations } from '../../api/mockApi'
import { WorkflowNode, StartNodeData, TaskNodeData, ApprovalNodeData, AutomatedStepNodeData, EndNodeData, AutomationAction } from '../../types'

export function StartForm({ node }: { node: WorkflowNode & { data: StartNodeData } }) {
  const update = useWorkflowStore(s => s.updateNodeData)
  const d = node.data
  return (
    <div className="node-form">
      <div className="form-section-title">Start Node</div>
      <Input label="Workflow Title" required value={d.title} placeholder="e.g. Employee Onboarding"
        onChange={e => update(node.id, { title: e.target.value })} />
      <KVEditor label="Metadata (optional)" pairs={d.metadata}
        onChange={metadata => update(node.id, { metadata })} />
    </div>
  )
}

export function TaskForm({ node }: { node: WorkflowNode & { data: TaskNodeData } }) {
  const update = useWorkflowStore(s => s.updateNodeData)
  const d = node.data
  return (
    <div className="node-form">
      <div className="form-section-title">Task Node</div>
      <Input label="Title" required value={d.title} placeholder="e.g. Collect Documents"
        onChange={e => update(node.id, { title: e.target.value })} />
      <Textarea label="Description" value={d.description} placeholder="What does this task involve?"
        onChange={e => update(node.id, { description: e.target.value })} />
      <Input label="Assignee" value={d.assignee} placeholder="e.g. HR Manager"
        onChange={e => update(node.id, { assignee: e.target.value })} />
      <Input label="Due Date" type="date" value={d.dueDate}
        onChange={e => update(node.id, { dueDate: e.target.value })} />
      <KVEditor label="Custom Fields" pairs={d.customFields}
        onChange={customFields => update(node.id, { customFields })} />
    </div>
  )
}

export function ApprovalForm({ node }: { node: WorkflowNode & { data: ApprovalNodeData } }) {
  const update = useWorkflowStore(s => s.updateNodeData)
  const d = node.data
  return (
    <div className="node-form">
      <div className="form-section-title">Approval Node</div>
      <Input label="Title" value={d.title} placeholder="e.g. Manager Sign-off"
        onChange={e => update(node.id, { title: e.target.value })} />
      <Select label="Approver Role"
        options={[{value:'Manager',label:'Manager'},{value:'HRBP',label:'HRBP'},{value:'Director',label:'Director'},{value:'VP',label:'VP'}]}
        value={d.approverRole} onChange={e => update(node.id, { approverRole: e.target.value })} />
      <div className="field">
        <label className="field-label">Auto-approve after (days)</label>
        <input type="number" className="form-input" min={0} value={d.autoApproveThreshold}
          onChange={e => update(node.id, { autoApproveThreshold: Number(e.target.value) })} />
        <p className="field-hint">0 = disabled</p>
      </div>
    </div>
  )
}

export function AutomatedStepForm({ node }: { node: WorkflowNode & { data: AutomatedStepNodeData } }) {
  const update = useWorkflowStore(s => s.updateNodeData)
  const [actions, setActions] = useState<AutomationAction[]>([])
  const [loading, setLoading] = useState(true)
  const d = node.data

  useEffect(() => { getAutomations().then(a => { setActions(a); setLoading(false) }) }, [])

  const selectedAction = actions.find(a => a.id === d.selectedActionId)

  return (
    <div className="node-form">
      <div className="form-section-title">Automated Step</div>
      <Input label="Title" value={d.title} placeholder="e.g. Send Welcome Email"
        onChange={e => update(node.id, { title: e.target.value })} />
      <div className="field">
        <label className="field-label">Action</label>
        {loading ? <p className="field-hint">Loading actions...</p> : (
          <select className="form-input form-select" value={d.selectedActionId}
            onChange={e => update(node.id, { selectedActionId: e.target.value, actionParams: {} })}>
            <option value="">Select an action...</option>
            {actions.map(a => <option key={a.id} value={a.id}>{a.label}</option>)}
          </select>
        )}
      </div>
      {selectedAction && (
        <div className="dynamic-params">
          <p className="field-hint" style={{marginBottom:6,fontWeight:600,color:'var(--cyan)'}}>Parameters</p>
          {selectedAction.params.map(param => (
            <Input key={param} label={param.charAt(0).toUpperCase()+param.slice(1)}
              value={d.actionParams[param]??''} placeholder={`Enter ${param}...`}
              onChange={e => update(node.id, { actionParams: { ...d.actionParams, [param]: e.target.value } })} />
          ))}
        </div>
      )}
    </div>
  )
}

export function EndForm({ node }: { node: WorkflowNode & { data: EndNodeData } }) {
  const update = useWorkflowStore(s => s.updateNodeData)
  const d = node.data
  return (
    <div className="node-form">
      <div className="form-section-title">End Node</div>
      <Input label="Completion Message" value={d.endMessage} placeholder="e.g. Onboarding Complete!"
        onChange={e => update(node.id, { endMessage: e.target.value })} />
      <Toggle label="Show Summary Report" checked={d.showSummary}
        onChange={showSummary => update(node.id, { showSummary })} />
    </div>
  )
}
