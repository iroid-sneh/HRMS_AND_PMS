'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { Search, Plus, Package, GitBranch, CheckCircle2, Clock, XCircle, AlertTriangle, Download, X, Check } from 'lucide-react';
import { toast } from 'sonner';

const builds = [
  { id: 'bld-001', version: 'v2.4.1', project: 'StyleNest E-commerce', projectId: 'proj-004', platform: 'Android', buildDate: '11 Apr 2026', releaseDate: null, status: 'UAT Pending', environment: 'Staging', bugs: 2, notes: 'Checkout flow implemented. Payment gateway integrated.', buildBy: 'Karan Joshi', approvedBy: null },
  { id: 'bld-002', version: 'v1.8.0', project: 'HealthSync Mobile', projectId: 'proj-003', platform: 'iOS + Android', buildDate: '10 Apr 2026', releaseDate: '11 Apr 2026', status: 'Client Approved', environment: 'Production', bugs: 0, notes: 'Biometric login added. Performance improvements.', buildBy: 'Sneha Patil', approvedBy: 'Dr. Anita Rao' },
  { id: 'bld-003', version: 'v3.1.2', project: 'TruckNow – Flutter App', projectId: 'proj-001', platform: 'Flutter', buildDate: '08 Apr 2026', releaseDate: null, status: 'QA Review', environment: 'Staging', bugs: 4, notes: 'GPS tracking module. Real-time location updates.', buildBy: 'Sneha Patil', approvedBy: null },
  { id: 'bld-004', version: 'v5.0.0', project: 'FinEdge Analytics', projectId: 'proj-005', platform: 'Web', buildDate: '06 Apr 2026', releaseDate: '07 Apr 2026', status: 'Released', environment: 'Production', bugs: 0, notes: 'Major dashboard redesign. New chart components.', buildBy: 'Karan Joshi', approvedBy: 'Rahul Bajaj' },
  { id: 'bld-005', version: 'v2.3.9', project: 'StyleNest E-commerce', projectId: 'proj-004', platform: 'iOS', buildDate: '04 Apr 2026', releaseDate: '05 Apr 2026', status: 'Released', environment: 'Production', bugs: 0, notes: 'Bug fixes & performance improvements.', buildBy: 'Karan Joshi', approvedBy: 'Meera Kapoor' },
  { id: 'bld-006', version: 'v1.2.0', project: 'LogiTrack Admin Panel', projectId: 'proj-002', platform: 'Web', buildDate: '03 Apr 2026', releaseDate: null, status: 'Build Failed', environment: 'Staging', bugs: 6, notes: 'User management module. Build failed due to dependency conflict.', buildBy: 'Rohan Verma', approvedBy: null },
  { id: 'bld-007', version: 'v4.9.2', project: 'FinEdge Analytics', projectId: 'proj-005', platform: 'Web', buildDate: '01 Apr 2026', releaseDate: '02 Apr 2026', status: 'Released', environment: 'Production', bugs: 0, notes: 'Minor UI fixes and data export feature.', buildBy: 'Karan Joshi', approvedBy: 'Rahul Bajaj' },
  { id: 'bld-008', version: 'v3.1.1', project: 'TruckNow – Flutter App', projectId: 'proj-001', platform: 'Flutter', buildDate: '28 Mar 2026', releaseDate: '29 Mar 2026', status: 'Released', environment: 'Production', bugs: 0, notes: 'Driver profile module. Route optimization.', buildBy: 'Sneha Patil', approvedBy: 'Vikram Nair' },
];

const statusConfig: Record<string, { bg: string; text: string; icon: React.ElementType }> = {
  'UAT Pending':     { bg: 'bg-amber-50',   text: 'text-amber-700',   icon: Clock },
  'Client Approved': { bg: 'bg-green-50',   text: 'text-green-700',   icon: CheckCircle2 },
  'QA Review':       { bg: 'bg-violet-50',  text: 'text-violet-700',  icon: AlertTriangle },
  'Released':        { bg: 'bg-emerald-50', text: 'text-emerald-700', icon: CheckCircle2 },
  'Build Failed':    { bg: 'bg-red-50',     text: 'text-red-700',     icon: XCircle },
  'In Progress':     { bg: 'bg-blue-50',    text: 'text-blue-700',    icon: Clock },
};

const platformColors: Record<string, string> = {
  'Flutter': 'bg-cyan-100 text-cyan-700', 'iOS': 'bg-blue-100 text-blue-700',
  'Android': 'bg-green-100 text-green-700', 'Web': 'bg-orange-100 text-orange-700',
  'iOS + Android': 'bg-violet-100 text-violet-700',
};

const envColors: Record<string, string> = {
  'Production': 'bg-green-100 text-green-700', 'Staging': 'bg-amber-100 text-amber-700', 'Development': 'bg-gray-100 text-gray-600',
};

export default function BuildReleaseManagementPage() {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterProject, setFilterProject] = useState('All');
  const [activeTab, setActiveTab] = useState<'builds' | 'releases'>('builds');
  const [showNewBuildModal, setShowNewBuildModal] = useState(false);
  const [buildForm, setBuildForm] = useState({
    version: '', project: '', platform: 'Web', environment: 'Staging',
    buildBy: '', notes: '', branch: ''
  });

  const projects = Array.from(new Set(builds.map(b => b.project)));

  const filtered = builds.filter(b => {
    const matchSearch = b.version.toLowerCase().includes(search.toLowerCase()) || b.project.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'All' || b.status === filterStatus;
    const matchProject = filterProject === 'All' || b.project === filterProject;
    const matchTab = activeTab === 'builds' || (activeTab === 'releases' && b.status === 'Released');
    return matchSearch && matchStatus && matchProject && matchTab;
  });

  const kpis = [
    { label: 'Total Builds', value: builds.length, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Released', value: builds.filter(b => b.status === 'Released').length, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'UAT Pending', value: builds.filter(b => b.status === 'UAT Pending').length, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Failed', value: builds.filter(b => b.status === 'Build Failed').length, color: 'text-red-600', bg: 'bg-red-50' },
  ];

  const handleCreateBuild = () => {
    if (!buildForm.version || !buildForm.project) {
      toast.error('Please fill required fields');
      return;
    }
    toast.success(`Build ${buildForm.version} triggered for ${buildForm.project}`);
    setShowNewBuildModal(false);
    setBuildForm({ version: '', project: '', platform: 'Web', environment: 'Staging', buildBy: '', notes: '', branch: '' });
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Build & Release Management</h1>
            <p className="text-sm text-gray-500 mt-0.5">Track builds, QA approvals, and production releases</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setShowNewBuildModal(true)} className="btn-primary text-sm flex items-center gap-1.5"><Plus size={15} /> New Build</button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {kpis.map(k => (
            <div key={k.label} className={`${k.bg} rounded-xl p-4`}>
              <p className="text-xs text-gray-500">{k.label}</p>
              <p className={`text-3xl font-bold mt-1 ${k.color}`}>{k.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-1 px-4 pt-4 border-b border-gray-100">
            {[{ id: 'builds', label: 'All Builds', icon: Package }, { id: 'releases', label: 'Releases', icon: GitBranch }].map(t => (
              <button key={t.id} onClick={() => setActiveTab(t.id as 'builds' | 'releases')}
                className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium rounded-t-lg transition-colors ${activeTab === t.id ? 'text-blue-600 border-b-2 border-blue-600 -mb-px bg-blue-50/50' : 'text-gray-500 hover:text-gray-700'}`}>
                <t.icon size={14} />{t.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 px-5 py-4 border-b border-gray-100">
            <div className="relative flex-1 max-w-xs">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" placeholder="Search builds..." value={search} onChange={e => setSearch(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-full" />
            </div>
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none">
              {['All', 'UAT Pending', 'QA Review', 'Client Approved', 'Released', 'Build Failed'].map(s => <option key={s}>{s}</option>)}
            </select>
            <select value={filterProject} onChange={e => setFilterProject(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none">
              <option value="All">All Projects</option>
              {projects.map(p => <option key={p}>{p}</option>)}
            </select>
          </div>

          <div className="divide-y divide-gray-50">
            {filtered.map(b => {
              const sc = statusConfig[b.status] || statusConfig['In Progress'];
              const SIcon = sc.icon;
              return (
                <div key={b.id} className="flex items-start gap-4 px-5 py-4 hover:bg-gray-50/50 group">
                  <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center flex-shrink-0">
                    <Package size={18} className="text-gray-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-semibold text-gray-900">{b.version}</span>
                      <span className={`text-[10px] font-medium px-2 py-0.5 rounded ${platformColors[b.platform] || 'bg-gray-100 text-gray-600'}`}>{b.platform}</span>
                      <span className={`text-[10px] font-medium px-2 py-0.5 rounded ${envColors[b.environment] || 'bg-gray-100 text-gray-600'}`}>{b.environment}</span>
                    </div>
                    <Link href={`/project-management/projects/${b.projectId}`} className="text-xs text-blue-600 hover:text-blue-700 mt-0.5 block">{b.project}</Link>
                    <p className="text-xs text-gray-500 mt-1">{b.notes}</p>
                    <div className="flex items-center gap-4 mt-2 text-[10px] text-gray-400">
                      <span>Built by {b.buildBy}</span>
                      <span>Build date: {b.buildDate}</span>
                      {b.releaseDate && <span>Released: {b.releaseDate}</span>}
                      {b.approvedBy && <span>Approved by: {b.approvedBy}</span>}
                      {b.bugs > 0 && <span className="text-red-500 font-medium">{b.bugs} bug{b.bugs !== 1 ? 's' : ''}</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded-full ${sc.bg} ${sc.text}`}>
                      <SIcon size={10} />{b.status}
                    </span>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      {b.status === 'UAT Pending' && (
                        <button onClick={() => toast.success(`Build ${b.version} approved for release!`)}
                          className="text-xs font-medium text-green-600 hover:text-green-700 px-2 py-1 bg-green-50 rounded-lg">Approve</button>
                      )}
                      {b.status === 'Client Approved' && (
                        <button onClick={() => toast.success(`Build ${b.version} released to production!`)}
                          className="text-xs font-medium text-blue-600 hover:text-blue-700 px-2 py-1 bg-blue-50 rounded-lg">Release</button>
                      )}
                      <button onClick={() => toast.success(`Downloading build ${b.version}`)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600"><Download size={13} /></button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="px-5 py-3 border-t border-gray-100">
            <p className="text-xs text-gray-500">Showing {filtered.length} of {builds.length} builds</p>
          </div>
        </div>
      </div>

      {/* New Build Modal */}
      {showNewBuildModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Trigger New Build</h2>
              <button onClick={() => setShowNewBuildModal(false)} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-colors"><X size={16} /></button>
            </div>
            <div className="px-6 py-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Version Number *</label>
                  <input type="text" placeholder="e.g. v3.2.0"
                    value={buildForm.version} onChange={e => setBuildForm({ ...buildForm, version: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Branch</label>
                  <input type="text" placeholder="e.g. release/v3.2.0"
                    value={buildForm.branch} onChange={e => setBuildForm({ ...buildForm, branch: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Project *</label>
                  <select value={buildForm.project} onChange={e => setBuildForm({ ...buildForm, project: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50">
                    <option value="">Select project...</option>
                    {projects.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Platform</label>
                  <select value={buildForm.platform} onChange={e => setBuildForm({ ...buildForm, platform: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50">
                    {['Web', 'iOS', 'Android', 'Flutter', 'iOS + Android'].map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Environment</label>
                  <select value={buildForm.environment} onChange={e => setBuildForm({ ...buildForm, environment: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50">
                    {['Development', 'Staging', 'Production'].map(e => <option key={e}>{e}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Build By</label>
                  <input type="text" placeholder="Developer name"
                    value={buildForm.buildBy} onChange={e => setBuildForm({ ...buildForm, buildBy: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Release Notes</label>
                  <textarea rows={3} placeholder="What's included in this build..."
                    value={buildForm.notes} onChange={e => setBuildForm({ ...buildForm, notes: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-gray-50 resize-none" />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 px-6 py-4 border-t border-gray-100">
              <button onClick={handleCreateBuild} className="flex-1 flex items-center justify-center gap-1.5 bg-blue-600 text-white text-sm font-medium py-2.5 rounded-lg hover:bg-blue-700 transition-colors">
                <Check size={14} /> Trigger Build
              </button>
              <button onClick={() => setShowNewBuildModal(false)} className="flex-1 text-sm font-medium py-2.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
