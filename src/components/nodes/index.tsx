import React from 'react'
import { NodeProps } from 'reactflow'
import BaseNode from './BaseNode'
import { StartNodeData, TaskNodeData, ApprovalNodeData, AutomatedStepNodeData, EndNodeData } from '../../types'

export function StartNodeComponent(p: NodeProps<StartNodeData>) {
  return <BaseNode {...p} data={p.data} color="#22d3ee" icon="▶" subtitle="Start" hasInput={false} />
}
export function TaskNodeComponent(p: NodeProps<TaskNodeData>) {
  return <BaseNode {...p} data={p.data} color="#a78bfa" icon="✦" subtitle="Task" />
}
export function ApprovalNodeComponent(p: NodeProps<ApprovalNodeData>) {
  return <BaseNode {...p} data={p.data} color="#fbbf24" icon="✓" subtitle={`Approval · ${p.data.approverRole}`} />
}
export function AutomatedStepNodeComponent(p: NodeProps<AutomatedStepNodeData>) {
  return <BaseNode {...p} data={p.data} color="#34d399" icon="⚡" subtitle="Automated" />
}
export function EndNodeComponent(p: NodeProps<EndNodeData>) {
  return <BaseNode {...p} data={p.data} color="#f87171" icon="■" subtitle="End" hasOutput={false} />
}
export default StartNodeComponent
