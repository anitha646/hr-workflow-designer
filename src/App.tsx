import React, { useCallback, useState } from 'react'
import ReactFlow, { Background, Controls, MiniMap, BackgroundVariant } from 'reactflow'
import 'reactflow/dist/style.css'
import { nanoid } from 'nanoid'
import { useWorkflowStore } from './store/workflowStore'
import { NODE_COLOR, DEFAULT_NODE_DATA } from './constants/nodeConfig'
import { NodeType } from './types'

import Sidebar        from './components/sidebar/Sidebar'
import NodeFormPanel  from './components/forms/NodeFormPanel'
import SandboxPanel   from './components/sandbox/SandboxPanel'
import Toolbar        from './components/ui/Toolbar'
import LoginModal     from './components/ui/LoginModal'
import WelcomeModal   from './components/ui/WelcomeModal'
import WorkflowChecklist from './components/ui/WorkflowChecklist'
import HelpTooltip    from './components/ui/HelpTooltip'

import { StartNodeComponent, TaskNodeComponent, ApprovalNodeComponent, AutomatedStepNodeComponent, EndNodeComponent } from './components/nodes/index'

const nodeTypes = {
  startNode: StartNodeComponent, taskNode: TaskNodeComponent,
  approvalNode: ApprovalNodeComponent, automatedStepNode: AutomatedStepNodeComponent,
  endNode: EndNodeComponent,
}

export default function App() {
  const [rfInstance, setRfInstance] = useState<any>(null)
  const {
    nodes, edges, onNodesChange, onEdgesChange, onConnect,
    selectNode, addNode, isSandboxOpen,
    showLoginModal, setShowLoginModal,
    showWelcome, setShowWelcome,
    currentEmployee,
  } = useWorkflowStore()

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault(); e.dataTransfer.dropEffect = 'move'
  }, [])

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    const type = e.dataTransfer.getData('application/reactflow') as NodeType
    if (!type || !rfInstance) return
    const position = rfInstance.screenToFlowPosition({ x: e.clientX, y: e.clientY })
    addNode({ id: nanoid(), type, position, data: { ...(DEFAULT_NODE_DATA[type] as any) } })
  }, [rfInstance, addNode])

  return (
    <div className="app-container">
      {/* LEFT SIDEBAR */}
      <Sidebar />

      {/* MAIN AREA */}
      <div className="canvas-area">
        <Toolbar />

        {/* EMPLOYEE BADGE */}
        {currentEmployee && (
          <div className="emp-badge">
            <div className="emp-badge-ring">
              <span className="emp-badge-av">{currentEmployee.avatar}</span>
            </div>
            <div>
              <p className="emp-badge-name">{currentEmployee.name}</p>
              <p className="emp-badge-meta">{currentEmployee.role} · {currentEmployee.department}</p>
            </div>
            <span className="emp-online" />
          </div>
        )}

        {/* CANVAS */}
        <div style={{ flex:1, position:'relative' }}>
          <ReactFlow
            nodes={nodes} edges={edges}
            onNodesChange={onNodesChange} onEdgesChange={onEdgesChange} onConnect={onConnect}
            onDrop={onDrop} onDragOver={onDragOver}
            onNodeClick={(_, node) => selectNode(node.id)}
            onPaneClick={() => selectNode(null)}
            onInit={setRfInstance}
            nodeTypes={nodeTypes} fitView deleteKeyCode="Delete"
            style={{ width:'100%', height:'100%' }}
          >
            <Background variant={BackgroundVariant.Dots} gap={28} size={1.2} color="#1a3a5c" />
            <Controls />
            <MiniMap nodeColor={n => NODE_COLOR[(n.type as NodeType) ?? 'taskNode']} maskColor="rgba(5,12,25,0.8)" />
          </ReactFlow>

          {/* CHECKLIST OVERLAY */}
          <div className="canvas-checklist">
            <WorkflowChecklist />
          </div>

          {/* HELP BUTTON */}
          <div className="canvas-help">
            <HelpTooltip />
          </div>

          {/* EMPTY STATE */}
          {nodes.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">🎯</div>
              <p className="empty-title">Your canvas is empty</p>
              <p className="empty-sub">Choose how to get started:</p>
              <div className="empty-actions">
                <button className="ea-btn ea-primary" onClick={() => setShowWelcome(true)}>
                  📋 Load a Template
                </button>
                <button className="ea-btn ea-secondary" onClick={() => setShowWelcome(true)}>
                  🎓 Show Tutorial
                </button>
              </div>
              <div className="empty-manual">
                <p>Or manually drag nodes from the sidebar →</p>
                <div className="empty-steps">
                  {['Start','Task / Approval','Automated Step','End'].map((s,i) => (
                    <React.Fragment key={i}>
                      <span className="estep">{i+1}. {s}</span>
                      {i < 3 && <span className="estep-arr">→</span>}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT FORM PANEL */}
      <NodeFormPanel />

      {/* MODALS */}
      {isSandboxOpen   && <SandboxPanel />}
      {showLoginModal  && <LoginModal   onClose={() => setShowLoginModal(false)} />}
      {showWelcome     && <WelcomeModal onClose={() => setShowWelcome(false)} />}
    </div>
  )
}
