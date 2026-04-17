import ClientPortalLayout from './components/ClientPortalLayout';
import ClientProjectHeader from './components/ClientProjectHeader';
import ClientMilestoneList from './components/ClientMilestoneList';
import ClientBuildHistory from './components/ClientBuildHistory';
import ClientFeedbackForm from './components/ClientFeedbackForm';
import ClientFeedbackHistory from './components/ClientFeedbackHistory';

export default function ClientPortalPage() {
  return (
    <ClientPortalLayout>
      <div className="space-y-6 animate-fade-in">
        <ClientProjectHeader />
        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <ClientMilestoneList />
            <ClientBuildHistory />
          </div>
          <div className="space-y-6">
            <ClientFeedbackForm />
            <ClientFeedbackHistory />
          </div>
        </div>
      </div>
    </ClientPortalLayout>
  );
}