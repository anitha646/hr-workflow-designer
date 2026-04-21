import { create } from 'zustand'
import { addEdge, applyNodeChanges, applyEdgeChanges, Connection, NodeChange, EdgeChange } from 'reactflow'
import { WorkflowNode, WorkflowEdge, WorkflowNodeData, SimulationResult, ValidationError, Employee } from '../types'
import { validateWorkflow } from '../utils/validation'

interface WorkflowState {
  nodes: WorkflowNode[]
  edges: WorkflowEdge[]
  selectedNodeId: string | null
  isSandboxOpen: boolean
  isSimulating: boolean
  simulationResult: SimulationResult | null
  validationErrors: ValidationError[]
  currentEmployee: Employee | null
  showLoginModal: boolean
  showWelcome: boolean
  workflowName: string

  onNodesChange: (c: NodeChange[]) => void
  onEdgesChange: (c: EdgeChange[]) => void
  onConnect: (c: Connection) => void
  addNode: (n: WorkflowNode) => void
  deleteNode: (id: string) => void
  selectNode: (id: string | null) => void
  updateNodeData: (id: string, data: Partial<WorkflowNodeData>) => void
  openSandbox: () => void
  closeSandbox: () => void
  setSimulating: (v: boolean) => void
  setSimulationResult: (r: SimulationResult | null) => void
  runValidation: () => ValidationError[]
  setEmployee: (e: Employee | null) => void
  setShowLoginModal: (v: boolean) => void
  setShowWelcome: (v: boolean) => void
  setWorkflowName: (n: string) => void
  loadTemplate: (nodes: WorkflowNode[], edges: WorkflowEdge[], name?: string) => void
  getSelectedNode: () => WorkflowNode | null
  resetCanvas: () => void

  // Live validation — runs automatically on every change
  liveValidationErrors: ValidationError[]
  _syncLiveValidation: (nodes: WorkflowNode[], edges: WorkflowEdge[]) => void
}

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  nodes: [], edges: [], selectedNodeId: null,
  isSandboxOpen: false, isSimulating: false,
  simulationResult: null,
  validationErrors: [],
  liveValidationErrors: [],
  currentEmployee: null, showLoginModal: false,
  showWelcome: true,
  workflowName: 'My Workflow',

  _syncLiveValidation: (nodes, edges) => {
    const errs = validateWorkflow(nodes, edges)
    set({ liveValidationErrors: errs })
  },

  onNodesChange: (c) => {
    set(s => {
      const nodes = applyNodeChanges(c, s.nodes) as WorkflowNode[]
      const errs = validateWorkflow(nodes, s.edges)
      return { nodes, liveValidationErrors: errs }
    })
  },
  onEdgesChange: (c) => {
    set(s => {
      const edges = applyEdgeChanges(c, s.edges)
      const errs = validateWorkflow(s.nodes, edges)
      return { edges, liveValidationErrors: errs }
    })
  },
  onConnect: (c) => {
    set(s => {
      const edges = addEdge({ ...c, animated: true, style: { stroke: '#a78bfa', strokeWidth: 2 } }, s.edges)
      const errs = validateWorkflow(s.nodes, edges)
      return { edges, liveValidationErrors: errs }
    })
  },
  addNode: (n) => {
    set(s => {
      const nodes = [...s.nodes, n]
      const errs = validateWorkflow(nodes, s.edges)
      return { nodes, liveValidationErrors: errs }
    })
  },
  deleteNode: (id) => {
    set(s => {
      const nodes = s.nodes.filter(n => n.id !== id)
      const edges = s.edges.filter(e => e.source !== id && e.target !== id)
      const errs = validateWorkflow(nodes, edges)
      return {
        nodes, edges,
        selectedNodeId: s.selectedNodeId === id ? null : s.selectedNodeId,
        liveValidationErrors: errs,
      }
    })
  },
  selectNode: (id) => set({ selectedNodeId: id }),
  updateNodeData: (id, data) => set(s => ({
    nodes: s.nodes.map(n => n.id === id ? { ...n, data: { ...n.data, ...data } as WorkflowNodeData } : n)
  })),

  openSandbox: () => set({ isSandboxOpen: true }),
  closeSandbox: () => set({ isSandboxOpen: false, simulationResult: null }),
  setSimulating: (v) => set({ isSimulating: v }),
  setSimulationResult: (r) => set({ simulationResult: r }),

  runValidation: () => {
    const { nodes, edges } = get()
    const errors = validateWorkflow(nodes, edges)
    set({ validationErrors: errors, liveValidationErrors: errors })
    return errors
  },

  setEmployee: (e) => set({ currentEmployee: e }),
  setShowLoginModal: (v) => set({ showLoginModal: v }),
  setShowWelcome: (v) => set({ showWelcome: v }),
  setWorkflowName: (n) => set({ workflowName: n }),

  loadTemplate: (nodes, edges, name) => {
    const errs = validateWorkflow(nodes, edges)
    set({ nodes, edges, selectedNodeId: null, validationErrors: errs, liveValidationErrors: errs, ...(name ? { workflowName: name } : {}) })
  },

  getSelectedNode: () => {
    const { nodes, selectedNodeId } = get()
    return nodes.find(n => n.id === selectedNodeId) ?? null
  },
  resetCanvas: () => set({
    nodes: [], edges: [], selectedNodeId: null,
    simulationResult: null, validationErrors: [], liveValidationErrors: []
  }),
}))
