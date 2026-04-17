import AppLayout from '@/components/AppLayout';
import PortfolioKPIs from './components/PortfolioKPIs';
import PortfolioCharts from './components/PortfolioCharts';
import ProjectTable from './components/ProjectTable';

export default function ProjectPortfolioDashboardPage() {
  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Project Portfolio
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">All active and recent delivery projects · iRoid Solutions</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm">Export</button>
            <button className="btn-primary text-sm">+ New Project</button>
          </div>
        </div>
        <PortfolioKPIs />
        <PortfolioCharts />
        <ProjectTable />
      </div>
    </AppLayout>
  );
}