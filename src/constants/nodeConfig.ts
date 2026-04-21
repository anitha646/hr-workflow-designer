import { NodeType, WorkflowNodeData, SidebarNodeConfig } from '../types'

export const NODE_CONFIGS: SidebarNodeConfig[] = [
  { type:'startNode',         label:'Start',          description:'Workflow entry point',    color:'#22d3ee', icon:'▶' },
  { type:'taskNode',          label:'Task',            description:'Human task or action',    color:'#a78bfa', icon:'✦' },
  { type:'approvalNode',      label:'Approval',        description:'Manager approval step',   color:'#fbbf24', icon:'✓' },
  { type:'automatedStepNode', label:'Automated Step',  description:'System-triggered action', color:'#34d399', icon:'⚡' },
  { type:'endNode',           label:'End',             description:'Workflow completion',     color:'#f87171', icon:'■' },
]

export const NODE_COLOR: Record<NodeType,string> = {
  startNode:'#22d3ee', taskNode:'#a78bfa', approvalNode:'#fbbf24',
  automatedStepNode:'#34d399', endNode:'#f87171',
}

export const DEFAULT_NODE_DATA: Record<NodeType, WorkflowNodeData> = {
  startNode:         { type:'startNode', title:'Start', metadata:[] },
  taskNode:          { type:'taskNode', title:'New Task', description:'', assignee:'', dueDate:'', customFields:[] },
  approvalNode:      { type:'approvalNode', title:'Approval Required', approverRole:'Manager', autoApproveThreshold:0 },
  automatedStepNode: { type:'automatedStepNode', title:'Automated Step', selectedActionId:'', actionParams:{} },
  endNode:           { type:'endNode', endMessage:'Workflow Complete ✓', showSummary:false },
}

// ── Workflow Templates ───────────────────────────────────────────────────────
export interface WorkflowTemplate {
  id: string
  name: string
  description: string
  icon: string
  nodes: any[]
  edges: any[]
}

export const WORKFLOW_TEMPLATES: WorkflowTemplate[] = [
  {
    id: 'onboarding',
    name: 'Employee Onboarding',
    description: '5-step onboarding flow',
    icon: '🎉',
    nodes: [
      { id:'t1', type:'startNode',         position:{x:300,y:50},  data:{ type:'startNode', title:'Onboarding Start', metadata:[] } },
      { id:'t2', type:'taskNode',          position:{x:300,y:180}, data:{ type:'taskNode', title:'Collect Documents', description:'ID, certificates', assignee:'HR Team', dueDate:'', customFields:[] } },
      { id:'t3', type:'automatedStepNode', position:{x:300,y:310}, data:{ type:'automatedStepNode', title:'Send Welcome Email', selectedActionId:'send_email', actionParams:{ to:'new_employee', subject:'Welcome!' } } },
      { id:'t4', type:'approvalNode',      position:{x:300,y:440}, data:{ type:'approvalNode', title:'Manager Sign-off', approverRole:'Manager', autoApproveThreshold:3 } },
      { id:'t5', type:'endNode',           position:{x:300,y:570}, data:{ type:'endNode', endMessage:'Onboarding Complete! 🎉', showSummary:true } },
    ],
    edges: [
      { id:'e1-2', source:'t1', target:'t2', animated:true, style:{stroke:'#22d3ee',strokeWidth:2} },
      { id:'e2-3', source:'t2', target:'t3', animated:true, style:{stroke:'#a78bfa',strokeWidth:2} },
      { id:'e3-4', source:'t3', target:'t4', animated:true, style:{stroke:'#34d399',strokeWidth:2} },
      { id:'e4-5', source:'t4', target:'t5', animated:true, style:{stroke:'#fbbf24',strokeWidth:2} },
    ],
  },
  {
    id: 'leave',
    name: 'Leave Approval',
    description: '3-step leave request',
    icon: '🗓️',
    nodes: [
      { id:'l1', type:'startNode',    position:{x:300,y:80},  data:{ type:'startNode', title:'Leave Request', metadata:[{id:'m1',key:'type',value:'Annual Leave'}] } },
      { id:'l2', type:'approvalNode', position:{x:300,y:220}, data:{ type:'approvalNode', title:'HR Approval', approverRole:'HRBP', autoApproveThreshold:2 } },
      { id:'l3', type:'automatedStepNode', position:{x:300,y:360}, data:{ type:'automatedStepNode', title:'Update Calendar', selectedActionId:'update_hris', actionParams:{ employeeId:'auto', field:'leave_balance', value:'-1' } } },
      { id:'l4', type:'endNode',      position:{x:300,y:490}, data:{ type:'endNode', endMessage:'Leave Approved ✓', showSummary:false } },
    ],
    edges: [
      { id:'el1', source:'l1', target:'l2', animated:true, style:{stroke:'#22d3ee',strokeWidth:2} },
      { id:'el2', source:'l2', target:'l3', animated:true, style:{stroke:'#fbbf24',strokeWidth:2} },
      { id:'el3', source:'l3', target:'l4', animated:true, style:{stroke:'#34d399',strokeWidth:2} },
    ],
  },
  {
    id: 'docverify',
    name: 'Document Verification',
    description: '4-step document check',
    icon: '📄',
    nodes: [
      { id:'d1', type:'startNode',         position:{x:300,y:60},  data:{ type:'startNode', title:'Document Submission', metadata:[] } },
      { id:'d2', type:'taskNode',          position:{x:300,y:190}, data:{ type:'taskNode', title:'Verify Authenticity', description:'Check ID documents', assignee:'Compliance Team', dueDate:'', customFields:[] } },
      { id:'d3', type:'automatedStepNode', position:{x:300,y:320}, data:{ type:'automatedStepNode', title:'Generate Report', selectedActionId:'generate_doc', actionParams:{ template:'verification_report', recipient:'HR' } } },
      { id:'d4', type:'approvalNode',      position:{x:300,y:450}, data:{ type:'approvalNode', title:'Director Sign-off', approverRole:'Director', autoApproveThreshold:5 } },
      { id:'d5', type:'endNode',           position:{x:300,y:580}, data:{ type:'endNode', endMessage:'Verification Complete', showSummary:true } },
    ],
    edges: [
      { id:'ed1', source:'d1', target:'d2', animated:true, style:{stroke:'#22d3ee',strokeWidth:2} },
      { id:'ed2', source:'d2', target:'d3', animated:true, style:{stroke:'#a78bfa',strokeWidth:2} },
      { id:'ed3', source:'d3', target:'d4', animated:true, style:{stroke:'#34d399',strokeWidth:2} },
      { id:'ed4', source:'d4', target:'d5', animated:true, style:{stroke:'#fbbf24',strokeWidth:2} },
    ],
  },
]
