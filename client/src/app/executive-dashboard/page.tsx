import AppLayout from '@/components/AppLayout';
import DeliveryHealthBento from './components/DeliveryHealthBento';
import UtilizationChart from './components/UtilizationChart';
import ProjectHealthChart from './components/ProjectHealthChart';
import MilestoneRiskTable from './components/MilestoneRiskTable';
import ActivityFeed from './components/ActivityFeed';
import PayrollBlockerPanel from './components/PayrollBlockerPanel';

export default function ExecutiveDashboardPage() {
  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Executive Dashboard
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">
              iRoid Solutions · Last updated 12 Apr 2026, 06:57 AM
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 text-xs text-green-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              Live Data
            </div>
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20">
              <option>This Week</option>
              <option>This Month</option>
              <option>This Quarter</option>
            </select>
          </div>
        </div>

        {/* KPI Bento Grid */}
        <DeliveryHealthBento />

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <UtilizationChart />
          </div>
          <div>
            <ProjectHealthChart />
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <MilestoneRiskTable />
          </div>
          <div className="space-y-6">
            <PayrollBlockerPanel />
            <ActivityFeed />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}