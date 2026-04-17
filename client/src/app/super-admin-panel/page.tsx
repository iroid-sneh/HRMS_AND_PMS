import AppLayout from '@/components/AppLayout';
import TenantKPIBento from './components/TenantKPIBento';
import TenantTable from './components/TenantTable';
import PlanDistributionChart from './components/PlanDistributionChart';
import TrialExpiryAlerts from './components/TrialExpiryAlerts';

export default function SuperAdminPanelPage() {
  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Super Admin Panel
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">Manage all tenant companies, plans, and platform usage</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm">
              Export Report
            </button>
            <button className="btn-primary text-sm">
              + Onboard Company
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <TenantKPIBento />

        {/* Charts + Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <PlanDistributionChart />
          </div>
          <div>
            <TrialExpiryAlerts />
          </div>
        </div>

        {/* Tenant Table */}
        <TenantTable />
      </div>
    </AppLayout>
  );
}