import { lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout/MainLayout';
import ProtectedRoute from '../components/ProtectedRoute';

const Login = lazy(() => import('../features/auth/Login'));
const Dashboard = lazy(() => import('../features/dashboard/Dashboard'));
const MasterModulePage = lazy(() => import('../features/masters/MasterModulePage'));
const TransactionModulePage = lazy(() => import('../features/transactions/TransactionModulePage'));
const InventoryPage = lazy(() => import('../features/inventory/InventoryPage'));
const FinancePage = lazy(() => import('../features/finance/FinancePage'));
const ReportsPage = lazy(() => import('../features/reports/ReportsPage'));
const AnalyticsPage = lazy(() => import('../features/reports/AnalyticsPage'));
const SettingsPage = lazy(() => import('../features/settings/SettingsPage'));
const NotFound = lazy(() => import('../features/errors/NotFound'));

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/masters/:module" element={<MasterModulePage />} />
        <Route path="/crm/:module" element={<MasterModulePage />} />
        <Route path="/hr/:module" element={<MasterModulePage />} />

        <Route path="/transactions/:module" element={<TransactionModulePage />} />

        <Route path="/inventory/current-stock" element={<InventoryPage />} />
        <Route path="/inventory/low-stock" element={<InventoryPage />} />
        <Route path="/inventory/batch-serial" element={<InventoryPage />} />

        <Route path="/finance/:page" element={<FinancePage />} />

        <Route path="/reports/:type" element={<ReportsPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />

        <Route path="/settings/:section" element={<SettingsPage />} />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
