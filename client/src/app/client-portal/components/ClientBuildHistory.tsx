'use client';
import React from 'react';
import { Download, ExternalLink, CheckCircle2, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';

// Backend integration point: GET /api/client-portal/builds?projectId=proj-001
// Note: Internal build notes are stripped server-side — only client-facing release notes shown
const builds = [
  {
    id: 'build-001', version: 'v2.4.0', platform: 'Flutter (Android)', date: '10 Apr 2026',
    milestone: 'UI Screens – Phase 2', status: 'QA Passed', releaseNotes: 'Payment gateway integrated. Trip history UI updated. Push notification improvements.',
    downloadLink: '#', crashFree: true, buildType: 'Beta',
  },
  {
    id: 'build-002', version: 'v2.3.2', platform: 'Flutter (iOS)', date: '07 Apr 2026',
    milestone: 'UI Screens – Phase 2', status: 'Client Review', releaseNotes: 'Map performance fix. Driver rating flow added. Minor UI polish.',
    downloadLink: '#', crashFree: true, buildType: 'Beta',
  },
  {
    id: 'build-003', version: 'v2.3.0', platform: 'Flutter (Android + iOS)', date: '01 Apr 2026',
    milestone: 'Core Feature – Phase 1', status: 'Approved', releaseNotes: 'Booking flow complete. Real-time tracking enabled. Offline mode added.',
    downloadLink: '#', crashFree: true, buildType: 'Release Candidate',
  },
  {
    id: 'build-004', version: 'v2.2.1', platform: 'Flutter (Android)', date: '22 Mar 2026',
    milestone: 'Core Feature – Phase 1', status: 'Superseded', releaseNotes: 'Bug fixes from UAT feedback. Login stability improved.',
    downloadLink: '#', crashFree: false, buildType: 'Beta',
  },
  {
    id: 'build-005', version: 'v2.1.0', platform: 'Flutter (Android + iOS)', date: '15 Mar 2026',
    milestone: 'Project Kickoff', status: 'Approved', releaseNotes: 'Initial build with login, registration, and dashboard.',
    downloadLink: '#', crashFree: true, buildType: 'Alpha',
  },
];

const statusConfig: Record<string, { bg: string; text: string; dot: string }> = {
  'QA Passed':     { bg: 'bg-green-50',  text: 'text-green-700',  dot: 'bg-green-500' },
  'Client Review': { bg: 'bg-amber-50',  text: 'text-amber-700',  dot: 'bg-amber-500' },
  'Approved':      { bg: 'bg-blue-50',   text: 'text-blue-700',   dot: 'bg-blue-500' },
  'Superseded':    { bg: 'bg-gray-100',  text: 'text-gray-500',   dot: 'bg-gray-400' },
  'QA Failed':     { bg: 'bg-red-50',    text: 'text-red-700',    dot: 'bg-red-500' },
};

const buildTypeColors: Record<string, string> = {
  Alpha:             'bg-gray-100 text-gray-600',
  Beta:              'bg-violet-100 text-violet-700',
  'Release Candidate': 'bg-blue-100 text-blue-700',
  Release:           'bg-green-100 text-green-700',
};

export default function ClientBuildHistory() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <div>
          <h3 className="text-base font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>
            Build Deliveries
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">{builds.length} builds delivered · Latest: v2.4.0</p>
        </div>
        <span className="status-badge text-[10px] bg-green-50 text-green-700">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
          Latest build ready
        </span>
      </div>

      <div className="divide-y divide-gray-50">
        {builds.map((build) => {
          const sc = statusConfig[build.status] || statusConfig['Superseded'];
          const btc = buildTypeColors[build.buildType] || buildTypeColors['Beta'];
          return (
            <div key={build.id} className="flex items-start gap-4 px-5 py-4 hover:bg-gray-50/40 transition-colors group">
              {/* Version Badge */}
              <div className="flex-shrink-0 text-center">
                <div className="w-14 h-10 rounded-lg bg-gray-900 flex items-center justify-center">
                  <span className="text-white text-[11px] font-bold">{build.version}</span>
                </div>
                <span className={`text-[9px] font-semibold mt-1 block px-1 py-0.5 rounded ${btc}`}>
                  {build.buildType}
                </span>
              </div>

              {/* Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <p className="text-sm font-semibold text-gray-800">{build.platform}</p>
                  <span className={`status-badge text-[10px] ${sc.bg} ${sc.text}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
                    {build.status}
                  </span>
                  {!build.crashFree && (
                    <span className="status-badge text-[10px] bg-red-50 text-red-600">
                      <AlertTriangle size={9} /> Crash reported
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-400 mb-1.5">{build.milestone} · {build.date}</p>
                <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">{build.releaseNotes}</p>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  title="Download build"
                  onClick={() => toast.success(`Downloading ${build.version}`)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-blue-50 hover:text-blue-600 border border-gray-200 transition-colors"
                >
                  <Download size={14} />
                </button>
                <button
                  title="Open build link"
                  onClick={() => toast.info(`Opening build link for ${build.version}`)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-600 border border-gray-200 transition-colors"
                >
                  <ExternalLink size={14} />
                </button>
                {build.status === 'Client Review' && (
                  <button
                    onClick={() => toast.success(`Build ${build.version} approved!`)}
                    className="flex items-center gap-1 text-xs font-medium text-green-700 bg-green-50 hover:bg-green-100 border border-green-200 px-2.5 py-1.5 rounded-lg transition-colors"
                  >
                    <CheckCircle2 size={11} /> Approve
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}