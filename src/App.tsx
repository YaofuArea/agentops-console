import { Routes, Route } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import Dashboard from './pages/Dashboard'
import WorkflowsPage from './pages/Workflows'
import WorkflowEditor from './pages/Workflows/WorkflowEditor'
import ExecutionPage from './pages/Execution'
import EvaluationPage from './pages/Evaluation'
import DeploymentsPage from './pages/Deployments'
import AuditPage from './pages/Audit'
import SettingsPage from './pages/Settings'

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/workflows" element={<WorkflowsPage />} />
        <Route path="/workflows/:id" element={<WorkflowEditor />} />
        <Route path="/execution" element={<ExecutionPage />} />
        <Route path="/evaluation" element={<EvaluationPage />} />
        <Route path="/deployments" element={<DeploymentsPage />} />
        <Route path="/audit" element={<AuditPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>
    </Routes>
  )
}
