import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";

// Pages
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import Unauthorized from "./pages/Unauthorized";

// Dashboards
import AdminDashboard from "./pages/dashboard/AdminDashboard";
import RAFDashboard from "./pages/dashboard/RAFDashboard";
import ManagementDashboard from "./pages/dashboard/ManagementDashboard";
import ProgramDashboard from "./pages/dashboard/ProgramDashboard";
import FieldDashboard from "./pages/dashboard/FieldDashboard";
import AuditorDashboard from "./pages/dashboard/AuditorDashboard";

// HR Module
import Employees from "./pages/hr/Employees";
import EmployeeProfile from "./pages/hr/EmployeeProfile";
import Contracts from "./pages/hr/Contracts";
import HRAlerts from "./pages/hr/HRAlerts";

// Finance Module
import Expenses from "./pages/finance/Expenses";
import SupportingDocuments from "./pages/finance/SupportingDocuments";

// Admin Module
import UserManagement from "./pages/admin/UserManagement";

// Programme Module
import Projects from "./pages/programme/Projects";
import Team from "./pages/programme/Team";

// Other Modules
import Audit from "./pages/Audit";
import Documents from "./pages/Documents";
import Settings from "./pages/Settings";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/unauthorized" element={<Unauthorized />} />

            {/* Root redirect to login */}
            <Route path="/" element={<Navigate to="/login" replace />} />

            {/* Admin Dashboard & Modules */}
            <Route
              path="/dashboard/admin"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/users"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <UserManagement />
                </ProtectedRoute>
              }
            />

            {/* RAF Dashboard & Modules */}
            <Route
              path="/dashboard/raf"
              element={
                <ProtectedRoute allowedRoles={['raf']}>
                  <RAFDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/hr/employees"
              element={
                <ProtectedRoute allowedRoles={['raf']}>
                  <Employees />
                </ProtectedRoute>
              }
            />
            <Route
              path="/hr/employees/:id"
              element={
                <ProtectedRoute allowedRoles={['raf']}>
                  <EmployeeProfile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/hr/contracts"
              element={
                <ProtectedRoute allowedRoles={['raf']}>
                  <Contracts />
                </ProtectedRoute>
              }
            />
            <Route
              path="/hr/alerts"
              element={
                <ProtectedRoute allowedRoles={['raf']}>
                  <HRAlerts />
                </ProtectedRoute>
              }
            />
            <Route
              path="/finance/expenses"
              element={
                <ProtectedRoute allowedRoles={['raf']}>
                  <Expenses />
                </ProtectedRoute>
              }
            />
            <Route
              path="/finance/documents"
              element={
                <ProtectedRoute allowedRoles={['raf']}>
                  <SupportingDocuments />
                </ProtectedRoute>
              }
            />
            <Route
              path="/audit"
              element={
                <ProtectedRoute allowedRoles={['raf', 'auditor']}>
                  <Audit />
                </ProtectedRoute>
              }
            />
            <Route
              path="/documents"
              element={
                <ProtectedRoute allowedRoles={['admin', 'raf', 'management', 'program', 'auditor']}>
                  <Documents />
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute allowedRoles={['admin', 'raf', 'management']}>
                  <Settings />
                </ProtectedRoute>
              }
            />

            {/* Management Dashboard */}
            <Route
              path="/dashboard/management"
              element={
                <ProtectedRoute allowedRoles={['management']}>
                  <ManagementDashboard />
                </ProtectedRoute>
              }
            />

            {/* Program Dashboard & Modules */}
            <Route
              path="/dashboard/program"
              element={
                <ProtectedRoute allowedRoles={['program']}>
                  <ProgramDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/programme/projects"
              element={
                <ProtectedRoute allowedRoles={['program']}>
                  <Projects />
                </ProtectedRoute>
              }
            />
            <Route
              path="/programme/team"
              element={
                <ProtectedRoute allowedRoles={['program']}>
                  <Team />
                </ProtectedRoute>
              }
            />

            {/* Field Dashboard */}
            <Route
              path="/dashboard/field"
              element={
                <ProtectedRoute allowedRoles={['field']}>
                  <FieldDashboard />
                </ProtectedRoute>
              }
            />

            {/* Auditor Dashboard */}
            <Route
              path="/dashboard/auditor"
              element={
                <ProtectedRoute allowedRoles={['auditor']}>
                  <AuditorDashboard />
                </ProtectedRoute>
              }
            />

            {/* Catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
