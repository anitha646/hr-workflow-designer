import { Node, Edge } from 'reactflow'

export type NodeType = 'startNode'|'taskNode'|'approvalNode'|'automatedStepNode'|'endNode'

export interface KeyValuePair { id: string; key: string; value: string }

export interface Employee {
  id: string; name: string; role: string
  department: string; email: string; avatar: string
}

export interface StartNodeData       { type:'startNode'; title:string; metadata:KeyValuePair[] }
export interface TaskNodeData        { type:'taskNode'; title:string; description:string; assignee:string; dueDate:string; customFields:KeyValuePair[] }
export interface ApprovalNodeData    { type:'approvalNode'; title:string; approverRole:string; autoApproveThreshold:number }
export interface AutomatedStepNodeData { type:'automatedStepNode'; title:string; selectedActionId:string; actionParams:Record<string,string> }
export interface EndNodeData         { type:'endNode'; endMessage:string; showSummary:boolean }

export type WorkflowNodeData = StartNodeData|TaskNodeData|ApprovalNodeData|AutomatedStepNodeData|EndNodeData
export type WorkflowNode = Node<WorkflowNodeData>
export type WorkflowEdge = Edge

export interface AutomationAction { id:string; label:string; params:string[] }

export interface SimulationStep {
  nodeId:string; nodeType:NodeType; title:string
  status:'success'|'warning'|'error'; message:string; timestamp:number
}
export interface SimulationResult {
  success:boolean; steps:SimulationStep[]; errors:string[]; duration:number
}
export interface WorkflowGraph { nodes:WorkflowNode[]; edges:WorkflowEdge[] }
export interface ValidationError { nodeId?:string; message:string; severity:'error'|'warning' }
export interface SidebarNodeConfig { type:NodeType; label:string; description:string; color:string; icon:string }
