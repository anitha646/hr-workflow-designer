import { AutomationAction, SimulationResult, WorkflowGraph, NodeType } from '../types'
const delay = (ms: number) => new Promise(r => setTimeout(r, ms))

export const getAutomations = async (): Promise<AutomationAction[]> => {
  await delay(250)
  return [
    { id:'send_email',     label:'Send Email',          params:['to','subject','body'] },
    { id:'generate_doc',   label:'Generate Document',   params:['template','recipient'] },
    { id:'send_slack',     label:'Send Slack Message',  params:['channel','message'] },
    { id:'create_ticket',  label:'Create JIRA Ticket',  params:['project','summary'] },
    { id:'update_hris',    label:'Update HRIS Record',  params:['employeeId','field','value'] },
  ]
}

const MSG: Record<NodeType,(t:string)=>string> = {
  startNode:         t => `Workflow "${t}" initiated`,
  taskNode:          t => `Task "${t}" assigned and queued`,
  approvalNode:      t => `Approval request "${t}" sent to approver`,
  automatedStepNode: t => `Automation "${t}" executed successfully`,
  endNode:           t => `✓ ${t}`,
}

export const simulateWorkflow = async (graph: WorkflowGraph): Promise<SimulationResult> => {
  await delay(500)
  const start = Date.now()
  const startNode = graph.nodes.find(n => n.data.type === 'startNode')
  if (!startNode) return { success:false, steps:[], errors:['No Start node found'], duration:0 }

  const adj: Record<string,string[]> = {}
  graph.edges.forEach(e => { if (!adj[e.source]) adj[e.source]=[]; adj[e.source].push(e.target) })

  const steps = []
  const visited = new Set<string>()
  const queue = [startNode.id]

  while (queue.length) {
    const id = queue.shift()!
    if (visited.has(id)) continue
    visited.add(id)
    const node = graph.nodes.find(n => n.id === id)
    if (!node) continue
    const d = node.data
    const title = 'title' in d ? d.title : 'endMessage' in d ? d.endMessage : 'Node'
    steps.push({
      nodeId: id, nodeType: d.type as NodeType, title: title as string,
      status: (d.type === 'approvalNode' ? 'warning' : 'success') as 'success'|'warning'|'error',
      message: MSG[d.type as NodeType]?.(title as string) ?? 'Executed',
      timestamp: Date.now(),
    })
    await delay(60)
    queue.push(...(adj[id] ?? []))
  }

  const errors: string[] = []
  graph.nodes.forEach(n => {
    if (!visited.has(n.id)) errors.push(`Node "${'title' in n.data ? n.data.title : n.id}" is unreachable`)
  })

  return { success: errors.length === 0, steps, errors, duration: Date.now() - start }
}
