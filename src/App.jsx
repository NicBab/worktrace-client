import React from "react";
import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import { ThemeProvider } from '@/lib/theme/ThemeContext';
import { OrgProvider } from '@/lib/org/OrgContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ScrollToTop from './components/ScrollToTop';
import ProtectedRoute from '@/components/ProtectedRoute';
import AppShell from '@/components/shell/AppShell';
// Auth pages
import Login from '@/screens/Login';
import Register from '@/screens/Register';
import ForgotPassword from '@/screens/ForgotPassword';
import ResetPassword from '@/screens/ResetPassword';
// Marketing
import Landing from '@/screens/landing/Landing';
// Pages
import Dashboard from '@/screens/Dashboard';
import Team from '@/screens/admin/Team';
import Roles from '@/screens/admin/Roles';
import CompanySettings from '@/screens/admin/CompanySettings';
import Subscription from '@/screens/admin/Subscription';
import Integrations from '@/screens/admin/Integrations';
import AuditLog from '@/screens/admin/AuditLog';
import DocumentCategories from '@/screens/admin/DocumentCategories';
import DocumentVault from '@/screens/documents/DocumentVault';
import DocumentDetail from '@/screens/documents/DocumentDetail';
import DocumentAnalytics from '@/screens/documents/DocumentAnalytics';
import Appearance from '@/screens/settings/Appearance';
import PortalLayout from '@/screens/portal/PortalLayout';
import PortalDashboard from '@/screens/portal/PortalDashboard';
import PortalWorkOrders from '@/screens/portal/PortalWorkOrders';
import PortalWorkOrderDetail from '@/screens/portal/PortalWorkOrderDetail';
import PortalProjects from '@/screens/portal/PortalProjects';
import PortalProjectDetail from '@/screens/portal/PortalProjectDetail';
import PortalEstimates from '@/screens/portal/PortalEstimates';
import PortalEstimateDetail from '@/screens/portal/PortalEstimateDetail';
import PortalInvoices from '@/screens/portal/PortalInvoices';
import PortalInvoiceDetail from '@/screens/portal/PortalInvoiceDetail';
import PortalDocuments from '@/screens/portal/PortalDocuments';
import PortalDocumentDetail from '@/screens/portal/PortalDocumentDetail';
import PortalReportDetail from '@/screens/portal/PortalReportDetail';
import PortalApprovals from '@/screens/portal/PortalApprovals';
import PortalMessages from '@/screens/portal/PortalMessages';
import PortalProfile from '@/screens/portal/PortalProfile';
// Mobile field workspace
import MobileLayout from '@/screens/mobile/MobileLayout';
import MobileHome from '@/screens/mobile/MobileHome';
import MobileJobs from '@/screens/mobile/MobileJobs';
import MobileWorkOrderDetail from '@/screens/mobile/MobileWorkOrderDetail';
import MobileScan from '@/screens/mobile/MobileScan';
import MobileReports from '@/screens/mobile/MobileReports';
import MobileSyncCenter from '@/screens/mobile/MobileSyncCenter';
import MobileMore from '@/screens/mobile/MobileMore';
import MobileStorage from '@/screens/mobile/MobileStorage';
// Employee portal
import EmployeeLayout from '@/screens/employee/EmployeeLayout';
import EmployeeHome from '@/screens/employee/EmployeeHome';
import EmployeeWork from '@/screens/employee/EmployeeWork';
import EmployeeReports from '@/screens/employee/EmployeeReports';
import EmployeeExpenses from '@/screens/employee/EmployeeExpenses';
import EmployeeTools from '@/screens/employee/EmployeeTools';
import EmployeePay from '@/screens/employee/EmployeePay';
import ExecutiveDashboard from '@/screens/analytics/ExecutiveDashboard';
import OperationsDashboard from '@/screens/analytics/OperationsDashboard';
import ProjectAnalytics from '@/screens/analytics/ProjectAnalytics';
import WorkforceDashboard from '@/screens/analytics/WorkforceDashboard';
import SafetyDashboard from '@/screens/analytics/SafetyDashboard';
import InventoryDashboard from '@/screens/analytics/InventoryDashboard';
import AssetFleetDashboard from '@/screens/analytics/AssetFleetDashboard';
import FinancialDashboard from '@/screens/analytics/FinancialDashboard';
import CustomerDashboard from '@/screens/analytics/CustomerDashboard';
import ComplianceDashboard from '@/screens/analytics/ComplianceDashboard';
import ReportBuilder from '@/screens/analytics/ReportBuilder';
import GoalsAndTargets from '@/screens/analytics/GoalsAndTargets';
import AnalyticsAdmin from '@/screens/analytics/AnalyticsAdmin';
import Assets from '@/screens/assets/Assets';
import AssetDetail from '@/screens/assets/AssetDetail';
import Fleet from '@/screens/fleet/Fleet';
import Maintenance from '@/screens/maintenance/Maintenance';
import ToolCheckouts from '@/screens/tools/ToolCheckouts';
import Inventory from '@/screens/inventory/Inventory';
import InventoryDetail from '@/screens/inventory/InventoryDetail';
import Warehouses from '@/screens/warehouses/Warehouses';
import WarehouseDetail from '@/screens/warehouses/WarehouseDetail';
import Vendors from '@/screens/vendors/Vendors';
import PurchaseOrders from '@/screens/purchasing/PurchaseOrders';
import PurchaseOrderDetail from '@/screens/purchasing/PurchaseOrderDetail';
import CreatePurchaseOrder from '@/screens/purchasing/CreatePurchaseOrder';
import DailyLaborReports from '@/screens/dlr/DailyLaborReports';
import Safety from '@/screens/safety/Safety';
import JsaDetail from '@/screens/safety/JsaDetail';
import DlrDetail from '@/screens/dlr/DlrDetail';
// Operational pages
import WorkOrders from '@/screens/workorders/WorkOrders';
import WorkOrderDetail from '@/screens/workorders/WorkOrderDetail';
import CreateWorkOrder from '@/screens/workorders/CreateWorkOrder';
import Customers from '@/screens/customers/Customers';
import CustomerDetail from '@/screens/customers/CustomerDetail';
import Dispatch from '@/screens/dispatch/Dispatch';
import Projects from '@/screens/projects/Projects';
import ProjectDetail from '@/screens/projects/ProjectDetail';
import CreateProject from '@/screens/projects/CreateProject';
import Crews from '@/screens/admin/Crews';
import MyWork from '@/screens/mywork/MyWork';
// Financial pages
import FinancialOverview from '@/screens/financial/FinancialOverview';
import Estimates from '@/screens/financial/Estimates';
import CreateEstimate from '@/screens/financial/CreateEstimate';
import EstimateDetail from '@/screens/financial/EstimateDetail';
import ChangeOrders from '@/screens/financial/ChangeOrders';
import ChangeOrderDetail from '@/screens/financial/ChangeOrderDetail';
import BillingReview from '@/screens/financial/BillingReview';
import Invoices from '@/screens/financial/Invoices';
import CreateInvoice from '@/screens/financial/CreateInvoice';
import InvoiceDetail from '@/screens/financial/InvoiceDetail';
import Payments from '@/screens/financial/Payments';
import PaymentDetail from '@/screens/financial/PaymentDetail';
import CreditMemos from '@/screens/financial/CreditMemos';
import Expenses from '@/screens/financial/Expenses';
import JobCosting from '@/screens/financial/JobCosting';
import RateBooks from '@/screens/financial/RateBooks';
import FinancialSettings from '@/screens/admin/FinancialSettings';
// Enterprise platform pages
import EnterpriseOverview from '@/screens/enterprise/EnterpriseOverview';
import IdentityProviders from '@/screens/enterprise/IdentityProviders';
import IdentityPolicy from '@/screens/enterprise/IdentityPolicy';
import ApiKeys from '@/screens/enterprise/ApiKeys';
import OAuthApps from '@/screens/enterprise/OAuthApps';
import Webhooks from '@/screens/enterprise/Webhooks';
import AutomationBuilder from '@/screens/enterprise/AutomationBuilder';
import EventBus from '@/screens/enterprise/EventBus';
import EnterpriseIntegrations from '@/screens/enterprise/Integrations';
import FeatureFlags from '@/screens/enterprise/FeatureFlags';
import Plugins from '@/screens/enterprise/Plugins';
import Marketplace from '@/screens/enterprise/Marketplace';
import Branding from '@/screens/enterprise/Branding';
import Localization from '@/screens/enterprise/Localization';
import TenantConfig from '@/screens/enterprise/TenantConfig';
import DeveloperPortal from '@/screens/enterprise/DeveloperPortal';
import EnterpriseAudit from '@/screens/enterprise/EnterpriseAudit';
// AI Platform pages
import AIOverview from '@/screens/ai/AIOverview';
import CopilotConsole from '@/screens/ai/CopilotConsole';
import AIProviders from '@/screens/ai/Providers';
import KnowledgeBase from '@/screens/ai/KnowledgeBase';
import SemanticSearch from '@/screens/ai/SemanticSearch';
import PromptLibrary from '@/screens/ai/PromptLibrary';
import AIRecommendations from '@/screens/ai/Recommendations';
import AIPredictions from '@/screens/ai/Predictions';
import AISummaries from '@/screens/ai/Summaries';
import AIGovernance from '@/screens/ai/Governance';
import AIObservability from '@/screens/ai/Observability';
import AIBudgets from '@/screens/ai/Budgets';
import AIEvaluations from '@/screens/ai/Evaluations';
import AIApprovals from '@/screens/ai/Approvals';
import AIPermissionsPage from '@/screens/ai/AIPermissions';
import AISettings from '@/screens/ai/AISettings';
import { AICopilotProvider } from '@/components/ai/AICopilotProvider';
import AICopilot from '@/components/ai/AICopilot';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-background">
        <div className="w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin"></div>
      </div>
    );
  }

  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      navigateToLogin();
      return null;
    }
  }

  return (
    <OrgProvider>
      <AICopilotProvider>
        <Routes>
        {/* Public marketing landing */}
        <Route path="/welcome" element={<Landing />} />

        {/* Authenticated application shell */}
        <Route element={<ProtectedRoute unauthenticatedElement={<Navigate to="/login" replace />} />}>
          <Route element={<AppShell />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/work-orders" element={<WorkOrders />} />
            <Route path="/work-orders/new" element={<CreateWorkOrder />} />
            <Route path="/work-orders/:id" element={<WorkOrderDetail />} />
            <Route path="/dispatch" element={<Dispatch />} />
            <Route path="/daily-labor-reports" element={<DailyLaborReports />} />
            <Route path="/safety" element={<Safety />} />
            <Route path="/safety/jsa/:id" element={<JsaDetail />} />
            <Route path="/dlr/:id" element={<DlrDetail />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/customers/:id" element={<CustomerDetail />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/new" element={<CreateProject />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/my-work" element={<MyWork />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/inventory/:id" element={<InventoryDetail />} />
            <Route path="/warehouses" element={<Warehouses />} />
            <Route path="/warehouses/:id" element={<WarehouseDetail />} />
            <Route path="/vendors" element={<Vendors />} />
            <Route path="/purchase-orders" element={<PurchaseOrders />} />
            <Route path="/purchase-orders/new" element={<CreatePurchaseOrder />} />
            <Route path="/purchase-orders/:id" element={<PurchaseOrderDetail />} />
            <Route path="/assets" element={<Assets />} />
            <Route path="/assets/:id" element={<AssetDetail />} />
            <Route path="/fleet" element={<Fleet />} />
            <Route path="/maintenance" element={<Maintenance />} />
            <Route path="/tool-checkout" element={<ToolCheckouts />} />
            <Route path="/financial" element={<FinancialOverview />} />
            <Route path="/financial/estimates" element={<Estimates />} />
            <Route path="/financial/estimates/new" element={<CreateEstimate />} />
            <Route path="/financial/estimates/:id" element={<EstimateDetail />} />
            <Route path="/financial/change-orders" element={<ChangeOrders />} />
            <Route path="/financial/change-orders/:id" element={<ChangeOrderDetail />} />
            <Route path="/financial/billing-review" element={<BillingReview />} />
            <Route path="/financial/invoices" element={<Invoices />} />
            <Route path="/financial/invoices/new" element={<CreateInvoice />} />
            <Route path="/financial/invoices/:id" element={<InvoiceDetail />} />
            <Route path="/financial/payments" element={<Payments />} />
            <Route path="/financial/payments/:id" element={<PaymentDetail />} />
            <Route path="/financial/credit-memos" element={<CreditMemos />} />
            <Route path="/financial/expenses" element={<Expenses />} />
            <Route path="/financial/job-costing" element={<JobCosting />} />
            <Route path="/financial/rate-books" element={<RateBooks />} />
            <Route path="/admin/financial-settings" element={<FinancialSettings />} />
            <Route path="/documents" element={<DocumentVault />} />
            <Route path="/documents/:id" element={<DocumentDetail />} />
            <Route path="/analytics/documents" element={<DocumentAnalytics />} />
            <Route path="/admin/appearance" element={<Appearance />} />
            <Route path="/analytics" element={<ExecutiveDashboard />} />
            <Route path="/analytics/executive" element={<ExecutiveDashboard />} />
            <Route path="/analytics/operations" element={<OperationsDashboard />} />
            <Route path="/analytics/projects" element={<ProjectAnalytics />} />
            <Route path="/analytics/workforce" element={<WorkforceDashboard />} />
            <Route path="/analytics/safety" element={<SafetyDashboard />} />
            <Route path="/analytics/inventory" element={<InventoryDashboard />} />
            <Route path="/analytics/assets-fleet" element={<AssetFleetDashboard />} />
            <Route path="/analytics/financial" element={<FinancialDashboard />} />
            <Route path="/analytics/customers" element={<CustomerDashboard />} />
            <Route path="/analytics/compliance" element={<ComplianceDashboard />} />
            <Route path="/analytics/reports" element={<ReportBuilder />} />
            <Route path="/analytics/goals" element={<GoalsAndTargets />} />
            <Route path="/analytics/admin" element={<AnalyticsAdmin />} />
            {/* Portal routes moved to separate PortalLayout below */}
            <Route path="/admin/crews" element={<Crews />} />
            <Route path="/admin/team" element={<Team />} />
            <Route path="/admin/roles" element={<Roles />} />
            <Route path="/admin/settings" element={<CompanySettings />} />
            <Route path="/admin/subscription" element={<Subscription />} />
            <Route path="/admin/integrations" element={<Integrations />} />
            <Route path="/admin/audit-log" element={<AuditLog />} />
            <Route path="/admin/document-categories" element={<DocumentCategories />} />
            {/* Enterprise platform */}
            <Route path="/admin/enterprise" element={<EnterpriseOverview />} />
            <Route path="/admin/enterprise/identity" element={<IdentityProviders />} />
            <Route path="/admin/enterprise/policy" element={<IdentityPolicy />} />
            <Route path="/admin/enterprise/service-accounts" element={<ApiKeys />} />
            <Route path="/admin/enterprise/api-keys" element={<ApiKeys />} />
            <Route path="/admin/enterprise/oauth" element={<OAuthApps />} />
            <Route path="/admin/enterprise/webhooks" element={<Webhooks />} />
            <Route path="/admin/enterprise/automation" element={<AutomationBuilder />} />
            <Route path="/admin/enterprise/events" element={<EventBus />} />
            <Route path="/admin/enterprise/integrations" element={<EnterpriseIntegrations />} />
            <Route path="/admin/enterprise/feature-flags" element={<FeatureFlags />} />
            <Route path="/admin/enterprise/plugins" element={<Plugins />} />
            <Route path="/admin/enterprise/marketplace" element={<Marketplace />} />
            <Route path="/admin/enterprise/branding" element={<Branding />} />
            <Route path="/admin/enterprise/localization" element={<Localization />} />
            <Route path="/admin/enterprise/tenant" element={<TenantConfig />} />
            <Route path="/admin/enterprise/developer" element={<DeveloperPortal />} />
            <Route path="/admin/enterprise/audit" element={<EnterpriseAudit />} />
            {/* AI Platform */}
            <Route path="/admin/ai" element={<AIOverview />} />
            <Route path="/admin/ai/copilot" element={<CopilotConsole />} />
            <Route path="/admin/ai/providers" element={<AIProviders />} />
            <Route path="/admin/ai/knowledge" element={<KnowledgeBase />} />
            <Route path="/admin/ai/search" element={<SemanticSearch />} />
            <Route path="/admin/ai/prompts" element={<PromptLibrary />} />
            <Route path="/admin/ai/recommendations" element={<AIRecommendations />} />
            <Route path="/admin/ai/predictions" element={<AIPredictions />} />
            <Route path="/admin/ai/summaries" element={<AISummaries />} />
            <Route path="/admin/ai/governance" element={<AIGovernance />} />
            <Route path="/admin/ai/observability" element={<AIObservability />} />
            <Route path="/admin/ai/budgets" element={<AIBudgets />} />
            <Route path="/admin/ai/evaluations" element={<AIEvaluations />} />
            <Route path="/admin/ai/approvals" element={<AIApprovals />} />
            <Route path="/admin/ai/permissions" element={<AIPermissionsPage />} />
            <Route path="/admin/ai/config" element={<AISettings />} />
          </Route>

          {/* Customer Portal — separate layout, no internal sidebar */}
          <Route element={<PortalLayout />}>
            <Route path="/portal" element={<PortalDashboard />} />
            <Route path="/portal/work-orders" element={<PortalWorkOrders />} />
            <Route path="/portal/work-orders/:id" element={<PortalWorkOrderDetail />} />
            <Route path="/portal/projects" element={<PortalProjects />} />
            <Route path="/portal/projects/:id" element={<PortalProjectDetail />} />
            <Route path="/portal/estimates" element={<PortalEstimates />} />
            <Route path="/portal/estimates/:id" element={<PortalEstimateDetail />} />
            <Route path="/portal/invoices" element={<PortalInvoices />} />
            <Route path="/portal/invoices/:id" element={<PortalInvoiceDetail />} />
            <Route path="/portal/documents" element={<PortalDocuments />} />
            <Route path="/portal/documents/:id" element={<PortalDocumentDetail />} />
            <Route path="/portal/reports/:type/:id" element={<PortalReportDetail />} />
            <Route path="/portal/approvals" element={<PortalApprovals />} />
            <Route path="/portal/messages" element={<PortalMessages />} />
            <Route path="/portal/profile" element={<PortalProfile />} />
          </Route>

          {/* Employee portal — role-gated field workspace */}
          <Route element={<EmployeeLayout />}>
            <Route path="/employee" element={<EmployeeHome />} />
            <Route path="/employee/work" element={<EmployeeWork />} />
            <Route path="/employee/reports" element={<EmployeeReports />} />
            <Route path="/employee/expenses" element={<EmployeeExpenses />} />
            <Route path="/employee/tools" element={<EmployeeTools />} />
            <Route path="/employee/pay" element={<EmployeePay />} />
          </Route>

          {/* Mobile field workspace — dedicated bottom-nav layout */}
          <Route element={<MobileLayout />}>
            <Route path="/mobile" element={<MobileHome />} />
            <Route path="/mobile/jobs" element={<MobileJobs />} />
            <Route path="/mobile/work-orders/:id" element={<MobileWorkOrderDetail />} />
            <Route path="/mobile/scan" element={<MobileScan />} />
            <Route path="/mobile/reports" element={<MobileReports />} />
            <Route path="/mobile/sync" element={<MobileSyncCenter />} />
            <Route path="/mobile/more" element={<MobileMore />} />
            <Route path="/mobile/storage" element={<MobileStorage />} />
          </Route>
        </Route>

        {/* Auth routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        <Route path="*" element={<PageNotFound />} />
      </Routes>
      <AICopilot />
      </AICopilotProvider>
    </OrgProvider>
  );
};


function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <QueryClientProvider client={queryClientInstance}>
          <Router>
            <ScrollToTop />
            <AuthenticatedApp />
          </Router>
          <Toaster />
        </QueryClientProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App