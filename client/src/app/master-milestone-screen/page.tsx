import AppLayout from '@/components/AppLayout';
import MilestoneKPIs from './components/MilestoneKPIs';
import MilestoneControls from './components/MilestoneControls';
import MilestoneTable from './components/MilestoneTable';

export default function MasterMilestoneScreenPage() {
  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Master Milestone Tracker
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">All milestones across projects · Weekly review mode</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm">Weekly Review</button>
            <button className="btn-primary text-sm">+ Add Milestone</button>
          </div>
        </div>
        <MilestoneKPIs />
        <MilestoneControls />
        <MilestoneTable />
      </div>
    </AppLayout>
  );
}