'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Link from 'next/link';
import { ArrowLeft, Calendar, Download, Plus, TrendingDown, Users, CheckCircle2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


const leaveBalances = [
  { emp: 'Rahul Kapoor', avatar: 'RK', color: 'from-blue-500 to-blue-700', role: 'CEO', dept: 'Management',
    casual: { total: 12, used: 2, remaining: 10 }, sick: { total: 12, used: 0, remaining: 12 },
    earned: { total: 18, used: 5, remaining: 13 }, compOff: { total: 0, used: 0, remaining: 0 } },
  { emp: 'Meera Joshi', avatar: 'MJ', color: 'from-violet-500 to-violet-700', role: 'HR Manager', dept: 'HR',
    casual: { total: 12, used: 3, remaining: 9 }, sick: { total: 12, used: 1, remaining: 11 },
    earned: { total: 18, used: 8, remaining: 10 }, compOff: { total: 2, used: 1, remaining: 1 } },
  { emp: 'Suresh Kumar', avatar: 'SK', color: 'from-green-500 to-green-700', role: 'Tech Lead', dept: 'Engineering',
    casual: { total: 12, used: 4, remaining: 8 }, sick: { total: 12, used: 2, remaining: 10 },
    earned: { total: 18, used: 6, remaining: 12 }, compOff: { total: 3, used: 1, remaining: 2 } },
  { emp: 'Priya Desai', avatar: 'PD', color: 'from-cyan-500 to-cyan-700', role: 'Flutter Dev', dept: 'Engineering',
    casual: { total: 12, used: 5, remaining: 7 }, sick: { total: 12, used: 3, remaining: 9 },
    earned: { total: 18, used: 4, remaining: 14 }, compOff: { total: 1, used: 0, remaining: 1 } },
  { emp: 'Amit Shah', avatar: 'AS', color: 'from-indigo-500 to-indigo-700', role: 'React Dev', dept: 'Engineering',
    casual: { total: 12, used: 6, remaining: 6 }, sick: { total: 12, used: 1, remaining: 11 },
    earned: { total: 18, used: 10, remaining: 8 }, compOff: { total: 2, used: 2, remaining: 0 } },
  { emp: 'Neha Gupta', avatar: 'NG', color: 'from-pink-500 to-pink-700', role: 'UI/UX Designer', dept: 'Design',
    casual: { total: 12, used: 7, remaining: 5 }, sick: { total: 12, used: 4, remaining: 8 },
    earned: { total: 18, used: 3, remaining: 15 }, compOff: { total: 0, used: 0, remaining: 0 } },
];

const leaveChartData = [
  { name: 'Casual', allocated: 12, used: 4.5, remaining: 7.5 },
  { name: 'Sick', allocated: 12, used: 1.8, remaining: 10.2 },
  { name: 'Earned', allocated: 18, used: 6, remaining: 12 },
  { name: 'Comp Off', allocated: 2, used: 0.7, remaining: 1.3 },
];

const upcomingLeaves = [
  { emp: 'Amit Shah', type: 'Earned Leave', from: '18 Apr', to: '22 Apr', days: 5, status: 'Approved' },
  { emp: 'Ravi Patel', type: 'Comp Off', from: '15 Apr', to: '15 Apr', days: 1, status: 'Approved' },
  { emp: 'Kiran Mehta', type: 'Casual Leave', from: '25 Apr', to: '26 Apr', days: 2, status: 'Pending' },
  { emp: 'Divya Singh', type: 'Sick Leave', from: '14 Apr', to: '14 Apr', days: 1, status: 'Approved' },
];

export default function LeaveBalancePage() {
  const [activeTab, setActiveTab] = useState<'balances' | 'upcoming' | 'ledger'>('balances');
  const [deptFilter, setDeptFilter] = useState('All');

  const departments = ['All', 'Engineering', 'Design', 'HR', 'Management', 'Quality'];
  const filtered = leaveBalances.filter(e => deptFilter === 'All' || e.dept === deptFilter);

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center gap-3">
          <Link href="/hrms/attendance" className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors">
            <ArrowLeft size={18} />
          </Link>
          <div className="flex-1">
            <p className="text-xs text-gray-400">HRMS / Attendance & Leave / Leave Balance</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Leave Balance</h1>
            <p className="text-sm text-gray-500 mt-0.5">Team leave balances and planning calendar · April 2026</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Leave balance report exported')}><Download size={14} /> Export</button>
            <Link href="/hrms/attendance/apply" className="btn-primary text-sm flex items-center gap-1.5"><Plus size={14} /> Apply Leave</Link>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Avg Casual Remaining', value: '7.5', sub: 'days per employee', icon: Calendar, color: 'blue' },
            { label: 'Avg Earned Remaining', value: '12', sub: 'days per employee', icon: CheckCircle2, color: 'green' },
            { label: 'Upcoming Leaves', value: '4', sub: 'next 30 days', icon: TrendingDown, color: 'amber' },
            { label: 'Team on Leave Today', value: '2', sub: 'of 32 employees', icon: Users, color: 'violet' },
          ].map((kpi, i) => {
            const Icon = kpi.icon;
            const colorMap: Record<string, { badge: string; text: string }> = {
              blue:   { badge: 'bg-blue-100 text-blue-600',    text: 'text-blue-700' },
              green:  { badge: 'bg-green-100 text-green-600',  text: 'text-green-700' },
              amber:  { badge: 'bg-amber-100 text-amber-600',  text: 'text-amber-700' },
              violet: { badge: 'bg-violet-100 text-violet-600', text: 'text-violet-700' },
            };
            const c = colorMap[kpi.color];
            return (
              <div key={i} className="metric-card flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl ${c.badge} flex items-center justify-center flex-shrink-0`}><Icon size={18} className={c.text} /></div>
                <div>
                  <p className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{kpi.value}</p>
                  <p className="text-xs text-gray-500">{kpi.label}</p>
                  <p className="text-[10px] text-gray-400">{kpi.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 w-fit">
          {(['balances', 'upcoming', 'ledger'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${activeTab === tab ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
              {tab === 'balances' ? 'Team Balances' : tab === 'upcoming' ? 'Upcoming Leaves' : 'Leave Ledger'}
            </button>
          ))}
        </div>

        {/* Team Balances Tab */}
        {activeTab === 'balances' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center gap-3">
                  <select value={deptFilter} onChange={e => setDeptFilter(e.target.value)}
                    className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20">
                    {departments.map(d => <option key={d}>{d}</option>)}
                  </select>
                </div>
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-100 bg-gray-50/50">
                        <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Employee</th>
                        <th className="text-center px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Casual</th>
                        <th className="text-center px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Sick</th>
                        <th className="text-center px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Earned</th>
                        <th className="text-center px-3 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Comp Off</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {filtered.map((emp, i) => (
                        <tr key={i} className="data-table-row">
                          <td className="px-5 py-3">
                            <div className="flex items-center gap-2.5">
                              <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${emp.color} flex items-center justify-center flex-shrink-0`}>
                                <span className="text-white text-[10px] font-semibold">{emp.avatar}</span>
                              </div>
                              <div>
                                <p className="text-sm font-medium text-gray-800">{emp.emp}</p>
                                <p className="text-[10px] text-gray-400">{emp.role}</p>
                              </div>
                            </div>
                          </td>
                          {[emp.casual, emp.sick, emp.earned, emp.compOff].map((lb, j) => (
                            <td key={j} className="px-3 py-3 text-center">
                              <div className="flex flex-col items-center">
                                <span className="text-sm font-bold text-gray-800">{lb.remaining}</span>
                                <span className="text-[10px] text-gray-400">{lb.used}/{lb.total} used</span>
                                <div className="w-12 bg-gray-100 rounded-full h-1 mt-1">
                                  <div className={`h-1 rounded-full ${lb.remaining < 3 ? 'bg-red-400' : lb.remaining < 6 ? 'bg-amber-400' : 'bg-blue-500'}`}
                                    style={{ width: `${(lb.remaining / lb.total) * 100}%` }} />
                                </div>
                              </div>
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <h3 className="text-sm font-semibold text-gray-700 mb-4">Team Leave Overview</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={leaveChartData} barSize={12}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                    <YAxis tick={{ fontSize: 10 }} />
                    <Tooltip />
                    <Bar dataKey="used" fill="#f59e0b" radius={[3, 3, 0, 0]} name="Used" stackId="a" />
                    <Bar dataKey="remaining" fill="#3b82f6" radius={[3, 3, 0, 0]} name="Remaining" stackId="a" />
                  </BarChart>
                </ResponsiveContainer>
                <div className="mt-3 space-y-2">
                  {[
                    { label: 'Casual Leave', total: 12, policy: 'Monthly accrual' },
                    { label: 'Sick Leave', total: 12, policy: 'Annual grant' },
                    { label: 'Earned Leave', total: 18, policy: '1.5 days/month' },
                    { label: 'Comp Off', total: 'As earned', policy: 'Weekend work' },
                  ].map((p, i) => (
                    <div key={i} className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">{p.label}</span>
                      <div className="text-right">
                        <span className="font-medium text-gray-700">{p.total} days</span>
                        <p className="text-[10px] text-gray-400">{p.policy}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Upcoming Leaves Tab */}
        {activeTab === 'upcoming' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-50">
              <h3 className="text-sm font-semibold text-gray-700">Upcoming Approved Leaves — Next 30 Days</h3>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  {['Employee', 'Leave Type', 'From', 'To', 'Days', 'Status'].map(h => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {upcomingLeaves.map((leave, i) => (
                  <tr key={i} className="data-table-row">
                    <td className="px-5 py-3 font-medium text-gray-800">{leave.emp}</td>
                    <td className="px-5 py-3 text-sm text-gray-600">{leave.type}</td>
                    <td className="px-5 py-3 text-sm text-gray-600">{leave.from}</td>
                    <td className="px-5 py-3 text-sm text-gray-600">{leave.to}</td>
                    <td className="px-5 py-3 text-sm font-medium text-gray-700">{leave.days}d</td>
                    <td className="px-5 py-3">
                      <span className={`status-badge text-[10px] ${leave.status === 'Approved' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'}`}>{leave.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Leave Ledger Tab */}
        {activeTab === 'ledger' && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-50">
              <h3 className="text-sm font-semibold text-gray-700">Leave Ledger — Suresh Kumar (April 2026)</h3>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  {['Date', 'Leave Type', 'Days', 'Transaction', 'Balance', 'Remarks'].map(h => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {[
                  { date: '01 Jan', type: 'Casual Leave', days: '+12', txn: 'Credit', balance: 12, remarks: 'Annual grant 2026' },
                  { date: '01 Jan', type: 'Earned Leave', days: '+1.5', txn: 'Credit', balance: 1.5, remarks: 'January accrual' },
                  { date: '15 Jan', type: 'Casual Leave', days: '-1', txn: 'Debit', balance: 11, remarks: 'Leave taken' },
                  { date: '01 Feb', type: 'Earned Leave', days: '+1.5', txn: 'Credit', balance: 3, remarks: 'February accrual' },
                  { date: '10 Feb', type: 'Casual Leave', days: '-2', txn: 'Debit', balance: 9, remarks: 'Leave taken' },
                  { date: '01 Mar', type: 'Earned Leave', days: '+1.5', txn: 'Credit', balance: 4.5, remarks: 'March accrual' },
                  { date: '20 Mar', type: 'Sick Leave', days: '-1', txn: 'Debit', balance: 11, remarks: 'Medical leave' },
                  { date: '01 Apr', type: 'Earned Leave', days: '+1.5', txn: 'Credit', balance: 6, remarks: 'April accrual' },
                ].map((entry, i) => (
                  <tr key={i} className="data-table-row">
                    <td className="px-5 py-3 text-sm text-gray-600">{entry.date}</td>
                    <td className="px-5 py-3 text-sm text-gray-700">{entry.type}</td>
                    <td className="px-5 py-3">
                      <span className={`text-sm font-semibold ${entry.txn === 'Credit' ? 'text-green-600' : 'text-red-500'}`}>{entry.days}</span>
                    </td>
                    <td className="px-5 py-3">
                      <span className={`status-badge text-[10px] ${entry.txn === 'Credit' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>{entry.txn}</span>
                    </td>
                    <td className="px-5 py-3 text-sm font-bold text-gray-800">{entry.balance}</td>
                    <td className="px-5 py-3 text-sm text-gray-500">{entry.remarks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
