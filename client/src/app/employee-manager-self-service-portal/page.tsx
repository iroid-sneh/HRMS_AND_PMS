import AppLayout from '@/components/AppLayout';
import SelfServiceTabs from './components/SelfServiceTabs';

export default function EmployeeManagerSelfServicePortalPage() {
  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Self-Service Portal
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">Your daily work hub · Sunday, 12 Apr 2026</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 text-xs text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
              2 pending approvals
            </div>
          </div>
        </div>
        <SelfServiceTabs />
      </div>
    </AppLayout>
  );
}