import React from "react";
import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import PageNotFound from '@/lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import { ThemeProvider } from '@/lib/theme/ThemeContext';
import { OrgProvider } from '@/lib/org/OrgContext';
import UserNotRegisteredError from '@/features/auth/components/UserNotRegisteredError';
import ScrollToTop from '@/components/app-shell/ScrollToTop';
import ProtectedRoute from '@/features/auth/components/ProtectedRoute';
import AppShell from '@/components/app-shell/AppShell';
import LegacyAuthRedirect from "@/features/auth/components/LegacyAuthRedirect";
// Auth pages
// Marketing
import Landing from '@/features/landing/components/Landing';
// Pages
import Dashboard from '@/features/dashboard/components/Dashboard';
import Team from '@/features/admin/components/Team';
import Roles from '@/features/admin/components/Roles';
import CompanySettings from '@/features/admin/components/CompanySettings';
import Subscription from '@/features/admin/components/Subscription';
import Integrations from '@/features/admin/components/Integrations';
import AuditLog from '@/features/admin/components/AuditLog';
import DocumentCategories from '@/features/admin/components/DocumentCategories';
import DocumentVault from '@/features/documents/components/DocumentVault';
import DocumentDetail from '@/features/documents/components/DocumentDetail';
import DocumentAnalytics from '@/features/documents/components/DocumentAnalytics';
import Appearance from '@/features/settings/components/Appearance';
import PortalLayout from '@/features/portal/components/PortalLayout';
import PortalDashboard from '@/features/portal/components/PortalDashboard';
import PortalWorkOrders from '@/features/portal/components/PortalWorkOrders';
import PortalWorkOrderDetail from '@/features/portal/components/PortalWorkOrderDetail';
import PortalProjects from '@/features/portal/components/PortalProjects';
import PortalProjectDetail from '@/features/portal/components/PortalProjectDetail';
import PortalEstimates from '@/features/portal/components/PortalEstimates';
import PortalEstimateDetail from '@/features/portal/components/PortalEstimateDetail';
import PortalInvoices from '@/features/portal/components/PortalInvoices';
import PortalInvoiceDetail from '@/features/portal/components/PortalInvoiceDetail';
import PortalDocuments from '@/features/portal/components/PortalDocuments';
import PortalDocumentDetail from '@/features/portal/components/PortalDocumentDetail';
import PortalReportDetail from '@/features/portal/components/PortalReportDetail';
import PortalApprovals from '@/features/portal/components/PortalApprovals';
import PortalMessages from '@/features/portal/components/PortalMessages';
import PortalProfile from '@/features/portal/components/PortalProfile';
// Mobile field workspace
import MobileLayout from '@/features/mobile/components/MobileLayout';
import MobileHome from '@/features/mobile/components/MobileHome';
import MobileJobs from '@/features/mobile/components/MobileJobs';
import MobileWorkOrderDetail from '@/features/mobile/components/MobileWorkOrderDetail';
import MobileScan from '@/features/mobile/components/MobileScan';
import MobileReports from '@/features/mobile/components/MobileReports';
import MobileSyncCenter from '@/features/mobile/components/MobileSyncCenter';
import MobileMore from '@/features/mobile/components/MobileMore';
import MobileStorage from '@/features/mobile/components/MobileStorage';
// Employee portal
import EmployeeLayout from '@/features/employee/components/EmployeeLayout';
import EmployeeHome from '@/features/employee/components/EmployeeHome';
import EmployeeWork from '@/features/employee/components/EmployeeWork';
import EmployeeReports from '@/features/employee/components/EmployeeReports';
import EmployeeExpenses from '@/features/employee/components/EmployeeExpenses';
import EmployeeTools from '@/features/employee/components/EmployeeTools';
import EmployeePay from '@/features/employee/components/EmployeePay';
import ExecutiveDashboard from '@/features/analytics/components/ExecutiveDashboard';
import OperationsDashboard from '@/features/analytics/components/OperationsDashboard';
import ProjectAnalytics from '@/features/analytics/components/ProjectAnalytics';
import WorkforceDashboard from '@/features/analytics/components/WorkforceDashboard';
import SafetyDashboard from '@/features/analytics/components/SafetyDashboard';
import InventoryDashboard from '@/features/analytics/components/InventoryDashboard';
import AssetFleetDashboard from '@/features/analytics/components/AssetFleetDashboard';
import FinancialDashboard from '@/features/analytics/components/FinancialDashboard';
import CustomerDashboard from '@/features/analytics/components/CustomerDashboard';
import ComplianceDashboard from '@/features/analytics/components/ComplianceDashboard';
import ReportBuilder from '@/features/analytics/components/ReportBuilder';
import GoalsAndTargets from '@/features/analytics/components/GoalsAndTargets';
import AnalyticsAdmin from '@/features/analytics/components/AnalyticsAdmin';
import Assets from '@/features/assets/components/Assets';
import AssetDetail from '@/features/assets/components/AssetDetail';
import Fleet from '@/features/fleet/components/Fleet';
import Maintenance from '@/features/maintenance/components/Maintenance';
import ToolCheckouts from '@/features/tools/components/ToolCheckouts';
import Inventory from '@/features/inventory/components/Inventory';
import InventoryDetail from '@/features/inventory/components/InventoryDetail';
import Warehouses from '@/features/warehouses/components/Warehouses';
import WarehouseDetail from '@/features/warehouses/components/WarehouseDetail';
import Vendors from '@/features/vendors/components/Vendors';
import PurchaseOrders from '@/features/purchasing/components/PurchaseOrders';
import PurchaseOrderDetail from '@/features/purchasing/components/PurchaseOrderDetail';
import CreatePurchaseOrder from '@/features/purchasing/components/CreatePurchaseOrder';
import DailyLaborReports from '@/features/dlr/components/DailyLaborReports';
import Safety from '@/features/safety/components/Safety';
import JsaDetail from '@/features/safety/components/JsaDetail';
import DlrDetail from '@/features/dlr/components/DlrDetail';
// Operational pages
import WorkOrders from '@/features/workorders/components/WorkOrders';
import WorkOrderDetail from '@/features/workorders/components/WorkOrderDetail';
import CreateWorkOrder from '@/features/workorders/components/CreateWorkOrder';
import Customers from '@/features/customers/components/Customers';
import CustomerDetail from '@/features/customers/components/CustomerDetail';
import Dispatch from '@/features/dispatch/components/Dispatch';
import Projects from '@/features/projects/components/Projects';
import ProjectDetail from '@/features/projects/components/ProjectDetail';
import CreateProject from '@/features/projects/components/CreateProject';
import Crews from '@/features/admin/components/Crews';
import MyWork from '@/features/mywork/components/MyWork';
// Financial pages
import FinancialOverview from '@/features/financial/components/FinancialOverview';
import Estimates from '@/features/financial/components/Estimates';
import CreateEstimate from '@/features/financial/components/CreateEstimate';
import EstimateDetail from '@/features/financial/components/EstimateDetail';
import ChangeOrders from '@/features/financial/components/ChangeOrders';
import ChangeOrderDetail from '@/features/financial/components/ChangeOrderDetail';
import BillingReview from '@/features/financial/components/BillingReview';
import Invoices from '@/features/financial/components/Invoices';
import CreateInvoice from '@/features/financial/components/CreateInvoice';
import InvoiceDetail from '@/features/financial/components/InvoiceDetail';
import Payments from '@/features/financial/components/Payments';
import PaymentDetail from '@/features/financial/components/PaymentDetail';
import CreditMemos from '@/features/financial/components/CreditMemos';
import Expenses from '@/features/financial/components/Expenses';
import JobCosting from '@/features/financial/components/JobCosting';
import RateBooks from '@/features/financial/components/RateBooks';
import FinancialSettings from '@/features/admin/components/FinancialSettings';
// Enterprise platform pages
import EnterpriseOverview from '@/features/enterprise/components/EnterpriseOverview';
import IdentityProviders from '@/features/enterprise/components/IdentityProviders';
import IdentityPolicy from '@/features/enterprise/components/IdentityPolicy';
import ApiKeys from '@/features/enterprise/components/ApiKeys';
import OAuthApps from '@/features/enterprise/components/OAuthApps';
import Webhooks from '@/features/enterprise/components/Webhooks';
import AutomationBuilder from '@/features/enterprise/components/AutomationBuilder';
import EventBus from '@/features/enterprise/components/EventBus';
import EnterpriseIntegrations from '@/features/enterprise/components/Integrations';
import FeatureFlags from '@/features/enterprise/components/FeatureFlags';
import Plugins from '@/features/enterprise/components/Plugins';
import Marketplace from '@/features/enterprise/components/Marketplace';
import Branding from '@/features/enterprise/components/Branding';
import Localization from '@/features/enterprise/components/Localization';
import TenantConfig from '@/features/enterprise/components/TenantConfig';
import DeveloperPortal from '@/features/enterprise/components/DeveloperPortal';
import EnterpriseAudit from '@/features/enterprise/components/EnterpriseAudit';
// AI Platform pages
import AIOverview from '@/features/ai/components/AIOverview';
import CopilotConsole from '@/features/ai/components/CopilotConsole';
import AIProviders from '@/features/ai/components/Providers';
import KnowledgeBase from '@/features/ai/components/KnowledgeBase';
import SemanticSearch from '@/features/ai/components/SemanticSearch';
import PromptLibrary from '@/features/ai/components/PromptLibrary';
import AIRecommendations from '@/features/ai/components/Recommendations';
import AIPredictions from '@/features/ai/components/Predictions';
import AISummaries from '@/features/ai/components/Summaries';
import AIGovernance from '@/features/ai/components/Governance';
import AIObservability from '@/features/ai/components/Observability';
import AIBudgets from '@/features/ai/components/Budgets';
import AIEvaluations from '@/features/ai/components/Evaluations';
import AIApprovals from '@/features/ai/components/Approvals';
import AIPermissionsPage from '@/features/ai/components/AIPermissions';
import AISettings from '@/features/ai/components/AISettings';
import { AICopilotProvider } from '@/features/ai/components/AICopilotProvider';
import AICopilot from '@/features/ai/components/AICopilot';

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
        <Route path="/login" element={<LegacyAuthRedirect />} />
        <Route path="/register" element={<LegacyAuthRedirect />} />
        <Route path="/forgot-password" element={<LegacyAuthRedirect />} />
        <Route path="/reset-password" element={<LegacyAuthRedirect />} />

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