import { WorkflowNode, WorkflowEdge, ValidationError } from '../types'

export const validateWorkflow = (nodes: WorkflowNode[], edges: WorkflowEdge[]): ValidationError[] => {
  const errors: ValidationError[] = []
  const starts = nodes.filter(n => n.data.type === 'startNode')
  const ends   = nodes.filter(n => n.data.type === 'endNode')

  if (starts.length === 0) errors.push({ message:'Workflow needs a Start node', severity:'error' })
  if (starts.length > 1)   errors.push({ message:'Only one Start node allowed', severity:'error' })
  if (ends.length === 0)   errors.push({ message:'Workflow needs an End node', severity:'error' })

  const connected = new Set<string>()
  edges.forEach(e => { connected.add(e.source); connected.add(e.target) })
  nodes.forEach(n => {
    if (!connected.has(n.id) && nodes.length > 1)
      errors.push({ nodeId:n.id, message:`"${'title' in n.data ? n.data.title : n.data.type}" is disconnected`, severity:'warning' })
  })

  // Cycle detection via DFS
  const adj: Record<string,string[]> = {}
  edges.forEach(e => { if (!adj[e.source]) adj[e.source]=[]; adj[e.source].push(e.target) })
  const visited = new Set<string>(), stack = new Set<string>()
  const dfs = (id: string): boolean => {
    visited.add(id); stack.add(id)
    for (const nb of adj[id]??[]) {
      if (!visited.has(nb) && dfs(nb)) return true
      if (stack.has(nb)) return true
    }
    stack.delete(id); return false
  }
  if (nodes.some(n => !visited.has(n.id) && dfs(n.id)))
    errors.push({ message:'Workflow contains a cycle — remove the loop', severity:'error' })

  return errors
}
