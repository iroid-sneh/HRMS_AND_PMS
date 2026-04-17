'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { DollarSign, Download, Play, Eye, FileText, Search, CreditCard, Wallet, RefreshCw } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { toast } from 'sonner';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';


const payrollSummary = [
  { month: 'Oct', gross: 2640000, deductions: 320000, net: 2320000 },
  { month: 'Nov', gross: 2680000, deductions: 330000, net: 2350000 },
  { month: 'Dec', gross: 2750000, deductions: 340000, net: 2410000 },
  { month: 'Jan', gross: 2720000, deductions: 335000, net: 2385000 },
  { month: 'Feb', gross: 2800000, deductions: 345000, net: 2455000 },
  { month: 'Mar', gross: 2840000, deductions: 350000, net: 2490000 },
  { month: 'Apr', gross: 2900000, deductions: 360000, net: 2540000 },
];

const employees = [
  { id: 'E001', name: 'Arjun Mehta', dept: 'Engineering', designation: 'Senior Developer', basic: 65000, hra: 26000, allowances: 12000, pf: 7800, tds: 8500, gross: 103000, net: 86700, status: 'Processed', avatar: 'AM' },
  { id: 'E002', name: 'Sneha Patel', dept: 'Design', designation: 'UI/UX Designer', basic: 55000, hra: 22000, allowances: 10000, pf: 6600, tds: 6200, gross: 87000, net: 74200, status: 'Processed', avatar: 'SP' },
  { id: 'E003', name: 'Priya Desai', dept: 'Engineering', designation: 'Flutter Developer', basic: 70000, hra: 28000, allowances: 14000, pf: 8400, tds: 10200, gross: 112000, net: 93400, status: 'Processed', avatar: 'PD' },
  { id: 'E004', name: 'Ravi Kumar', dept: 'QA', designation: 'QA Engineer', basic: 48000, hra: 19200, allowances: 8000, pf: 5760, tds: 4800, gross: 75200, net: 64640, status: 'Pending', avatar: 'RK' },
  { id: 'E005', name: 'Kiran Mehta', dept: 'Delivery', designation: 'Project Manager', basic: 90000, hra: 36000, allowances: 18000, pf: 10800, tds: 15000, gross: 144000, net: 118200, status: 'On Hold', avatar: 'KM' },
  { id: 'E006', name: 'Amit Shah', dept: 'Engineering', designation: 'React Developer', basic: 60000, hra: 24000, allowances: 11000, pf: 7200, tds: 7800, gross: 95000, net: 80000, status: 'Processed', avatar: 'AS' },
  { id: 'E007', name: 'Neha Gupta', dept: 'Design', designation: 'Senior Designer', basic: 62000, hra: 24800, allowances: 11500, pf: 7440, tds: 8100, gross: 98300, net: 82760, status: 'Processed', avatar: 'NG' },
];

const statusColor: Record<string, string> = {
  Processed: 'bg-green-50 text-green-700',
  Pending: 'bg-amber-50 text-amber-700',
  'On Hold': 'bg-red-50 text-red-700',
};

const formatCurrency = (v: number) => `₹${(v / 1000).toFixed(0)}K`;

export default function PayrollProcessingPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [activeTab, setActiveTab] = useState<'register' | 'summary' | 'compliance'>('register');
  const [runningPayroll, setRunningPayroll] = useState(false);

  const filtered = employees.filter(e => {
    const matchSearch = e.name.toLowerCase().includes(search.toLowerCase()) || e.dept.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || e.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleRunPayroll = () => {
    setRunningPayroll(true);
    setTimeout(() => {
      setRunningPayroll(false);
      toast.success('Payroll for April 2026 processed successfully! ₹28.4L disbursed.');
    }, 2000);
  };

  const totalGross = employees.reduce((s, e) => s + e.gross, 0);
  const totalNet = employees.reduce((s, e) => s + e.net, 0);
  const totalPF = employees.reduce((s, e) => s + e.pf, 0);
  const totalTDS = employees.reduce((s, e) => s + e.tds, 0);

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 mb-1">HR Manager / Payroll Processing</p>
            <h1 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Payroll Processing</h1>
            <p className="text-sm text-gray-500 mt-0.5">April 2026 · 92 employees · Cycle: 1–30 Apr</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm" onClick={() => toast.success('Payroll report exported')}><Download size={14} /> Export</button>
            <button onClick={handleRunPayroll} disabled={runningPayroll}
              className="btn-primary text-sm flex items-center gap-1.5 disabled:opacity-60">
              {runningPayroll ? <RefreshCw size={14} className="animate-spin" /> : <Play size={14} />}
              {runningPayroll ? 'Processing...' : 'Run Payroll'}
            </button>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Gross Payroll', value: `₹${(totalGross / 100000).toFixed(1)}L`, sub: 'April 2026', icon: DollarSign, color: 'bg-blue-50 text-blue-700' },
            { label: 'Net Disbursement', value: `₹${(totalNet / 100000).toFixed(1)}L`, sub: 'After deductions', icon: Wallet, color: 'bg-green-50 text-green-700' },
            { label: 'Total PF', value: `₹${(totalPF / 1000).toFixed(0)}K`, sub: 'Employee + Employer', icon: CreditCard, color: 'bg-violet-50 text-violet-700' },
            { label: 'TDS Deducted', value: `₹${(totalTDS / 1000).toFixed(0)}K`, sub: 'This month', icon: FileText, color: 'bg-amber-50 text-amber-700' },
          ].map((kpi, i) => {
            const Icon = kpi.icon;
            return (
              <div key={i} className="metric-card flex items-center gap-4">
                <div className={`w-10 h-10 ${kpi.color} rounded-xl flex items-center justify-center flex-shrink-0`}><Icon size={18} /></div>
                <div>
                  <p className="text-xl font-bold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>{kpi.value}</p>
                  <p className="text-xs text-gray-500">{kpi.label}</p>
                  <p className="text-[10px] text-gray-400">{kpi.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 rounded-xl p-1 w-fit">
          {(['register', 'summary', 'compliance'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${activeTab === tab ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
              {tab === 'register' ? 'Payroll Register' : tab === 'summary' ? 'Monthly Summary' : 'Compliance'}
            </button>
          ))}
        </div>

        {activeTab === 'register' && (
          <>
            <div className="flex items-center gap-3">
              <div className="relative flex-1 max-w-xs">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search employee..." className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none">
                {['All', 'Processed', 'Pending', 'On Hold'].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="card overflow-hidden p-0">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    {['Employee', 'Department', 'Basic', 'HRA', 'Allowances', 'Gross', 'PF', 'TDS', 'Net Pay', 'Status', 'Actions'].map(h => (
                      <th key={h} className="text-left text-xs font-semibold text-gray-500 px-3 py-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filtered.map(emp => (
                    <tr key={emp.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-3 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center text-xs font-semibold text-blue-700">{emp.avatar}</div>
                          <div>
                            <p className="text-sm font-medium text-gray-800">{emp.name}</p>
                            <p className="text-xs text-gray-400">{emp.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-sm text-gray-600">{emp.dept}</td>
                      <td className="px-3 py-3 text-sm text-gray-700">₹{(emp.basic / 1000).toFixed(0)}K</td>
                      <td className="px-3 py-3 text-sm text-gray-700">₹{(emp.hra / 1000).toFixed(0)}K</td>
                      <td className="px-3 py-3 text-sm text-gray-700">₹{(emp.allowances / 1000).toFixed(0)}K</td>
                      <td className="px-3 py-3 text-sm font-semibold text-gray-900">₹{(emp.gross / 1000).toFixed(0)}K</td>
                      <td className="px-3 py-3 text-sm text-red-600">-₹{(emp.pf / 1000).toFixed(1)}K</td>
                      <td className="px-3 py-3 text-sm text-red-600">-₹{(emp.tds / 1000).toFixed(1)}K</td>
                      <td className="px-3 py-3 text-sm font-bold text-green-700">₹{(emp.net / 1000).toFixed(1)}K</td>
                      <td className="px-3 py-3"><span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${statusColor[emp.status]}`}>{emp.status}</span></td>
                      <td className="px-3 py-3">
                        <div className="flex items-center gap-1">
                          <Link href={`/hrms/payroll/${emp.id}`} className="p-1.5 hover:bg-blue-50 rounded-lg text-gray-400 hover:text-blue-600 transition-colors"><Eye size={14} /></Link>
                          <button className="p-1.5 hover:bg-green-50 rounded-lg text-gray-400 hover:text-green-600 transition-colors" onClick={() => toast.success(`Payslip sent to ${emp.name}`)}><FileText size={14} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === 'summary' && (
          <div className="card">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Payroll Trend (Last 7 Months)</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={payrollSummary} barSize={18}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} tickFormatter={v => `₹${(v / 100000).toFixed(0)}L`} />
                <Tooltip formatter={(v: number) => `₹${(v / 100000).toFixed(2)}L`} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="gross" name="Gross" fill="#6366f1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="deductions" name="Deductions" fill="#ef4444" radius={[4, 4, 0, 0]} />
                <Bar dataKey="net" name="Net Pay" fill="#22c55e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {activeTab === 'compliance' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: 'PF Filing', status: 'Filed', dueDate: '15 Apr', amount: '₹1.24L', color: 'green' },
              { title: 'ESIC Filing', status: 'Pending', dueDate: '21 Apr', amount: '₹38K', color: 'amber' },
              { title: 'TDS Deposit', status: 'Filed', dueDate: '07 Apr', amount: '₹56.6K', color: 'green' },
              { title: 'PT Filing', status: 'Pending', dueDate: '30 Apr', amount: '₹18.4K', color: 'amber' },
            ].map((item, i) => {
              const colorMap: Record<string, { bg: string; text: string; badge: string }> = {
                green: { bg: 'bg-green-50', text: 'text-green-700', badge: 'bg-green-100 text-green-700' },
                amber: { bg: 'bg-amber-50', text: 'text-amber-700', badge: 'bg-amber-100 text-amber-700' },
              };
              const c = colorMap[item.color];
              return (
                <div key={i} className={`card border-l-4 ${item.color === 'green' ? 'border-green-500' : 'border-amber-500'}`}>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-800">{item.title}</h4>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${c.badge}`}>{item.status}</span>
                  </div>
                  <p className="text-sm text-gray-600">Amount: <span className="font-semibold text-gray-800">{item.amount}</span></p>
                  <p className="text-sm text-gray-600">Due: <span className="font-semibold text-gray-800">{item.dueDate}</span></p>
                  <div className="mt-3 flex gap-2">
                    <Link href="/hrms/payroll/compliance" className="btn-secondary text-xs">View Details</Link>
                    {item.status === 'Pending' && <button className="btn-primary text-xs" onClick={() => toast.success(`${item.title} initiated`)}>File Now</button>}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
