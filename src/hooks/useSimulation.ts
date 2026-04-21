import { useCallback } from 'react'
import { useWorkflowStore } from '../store/workflowStore'
import { simulateWorkflow } from '../api/mockApi'

export const useSimulation = () => {
  const {
    nodes, edges,
    isSimulating, simulationResult,
    setSimulating, setSimulationResult,
    liveValidationErrors,
    openSandbox, closeSandbox, isSandboxOpen,
  } = useWorkflowStore()

  const runSimulation = useCallback(async () => {
    // Block if there are hard errors
    const hasErrors = liveValidationErrors.some(e => e.severity === 'error')
    if (hasErrors) return

    setSimulating(true)
    setSimulationResult(null)

    try {
      const result = await simulateWorkflow({ nodes, edges })
      setSimulationResult(result)
    } catch {
      setSimulationResult({ success: false, steps: [], errors: ['Simulation failed unexpectedly'], duration: 0 })
    } finally {
      setSimulating(false)
    }
  }, [nodes, edges, liveValidationErrors, setSimulating, setSimulationResult])

  return { runSimulation, isSimulating, simulationResult, isSandboxOpen, openSandbox, closeSandbox }
}
