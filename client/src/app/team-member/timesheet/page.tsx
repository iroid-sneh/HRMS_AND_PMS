'use client';
import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { ChevronLeft, ChevronRight, Send, Plus, Trash2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const dates = ['Apr 7', 'Apr 8', 'Apr 9', 'Apr 10', 'Apr 11'];

interface TimesheetRow {
  id: number;
  project: string;
  task: string;
  type: string;
  hours: number[];
}

const initialRows: TimesheetRow[] = [
  { id: 1, project: 'iRoid HRMS', task: 'Implement OAuth2 login flow', type: 'Development', hours: [3, 4, 2, 0, 0] },
  { id: 2, project: 'iRoid HRMS', task: 'Fix pagination bug', type: 'Bug Fix', hours: [1, 0, 2, 3, 1] },
  { id: 3, project: 'iRoid HRMS', task: 'Code review: PR #142', type: 'Review', hours: [0, 1, 0, 1, 0] },
  { id: 4, project: 'Internal', task: 'Team standup & meetings', type: 'Meeting', hours: [0.5, 0.5, 0.5, 0.5, 0.5] },
];

const pastTimesheets = [
  { week: 'Week 14 (Apr 1–5)', status: 'Approved', total: '38h', approver: 'Rahul Kapoor', date: 'Apr 7' },
  { week: 'Week 13 (Mar 25–29)', status: 'Approved', total: '40h', approver: 'Rahul Kapoor', date: 'Mar 31' },
  { week: 'Week 12 (Mar 18–22)', status: 'Rejected', total: '32h', approver: 'Rahul Kapoor', date: 'Mar 25' },
  { week: 'Week 11 (Mar 11–15)', status: 'Approved', total: '40h', approver: 'Rahul Kapoor', date: 'Mar 18' },
];

const weeklyChart = [
  { week: 'W10', logged: 38, billable: 32 },
  { week: 'W11', logged: 40, billable: 36 },
  { week: 'W12', logged: 32, billable: 28 },
  { week: 'W13', logged: 40, billable: 38 },
  { week: 'W14', logged: 38, billable: 34 },
  { week: 'W15', logged: 36.5, billable: 31 },
];

const statusColor: Record<string, string> = {
  Approved: 'bg-green-100 text-green-700',
  Rejected: 'bg-red-100 text-red-700',
  Pending: 'bg-amber-100 text-amber-700',
  Draft: 'bg-gray-100 text-gray-600',
};

export default function TimesheetPage() {
  const [rows, setRows] = useState<TimesheetRow[]>(initialRows);
  const [submitted, setSubmitted] = useState(false);

  const updateHours = (rowId: number, dayIdx: number, val: string) => {
    setRows(prev => prev.map(r => r.id === rowId ? { ...r, hours: r.hours.map((h, i) => i === dayIdx ? parseFloat(val) || 0 : h) } : r));
  };

  const addRow = () => {
    setRows(prev => [...prev, { id: Date.now(), project: 'iRoid HRMS', task: '', type: 'Development', hours: [0, 0, 0, 0, 0] }]);
  };

  const removeRow = (id: number) => setRows(prev => prev.filter(r => r.id !== id));

  const dayTotals = days.map((_, di) => rows.reduce((s, r) => s + r.hours[di], 0));
  const grandTotal = dayTotals.reduce((s, h) => s + h, 0);

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Timesheet</h1>
            <p className="text-sm text-gray-500 mt-0.5">Week 15 · Apr 7–11, 2025</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"><ChevronLeft size={16} /></button>
            <span className="text-sm font-medium text-gray-700 px-2">Apr 7–11</span>
            <button className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"><ChevronRight size={16} /></button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Total Hours', value: `${grandTotal.toFixed(1)}h`, color: 'text-gray-800', bg: 'bg-gray-50' },
            { label: 'Billable Hours', value: '31h', color: 'text-green-700', bg: 'bg-green-50' },
            { label: 'Non-Billable', value: `${(grandTotal - 31).toFixed(1)}h`, color: 'text-amber-700', bg: 'bg-amber-50' },
            { label: 'Status', value: submitted ? 'Submitted' : 'Draft', color: submitted ? 'text-blue-700' : 'text-gray-600', bg: submitted ? 'bg-blue-50' : 'bg-gray-50' },
          ].map(c => (
            <div key={c.label} className={`rounded-xl p-4 ${c.bg}`}>
              <p className="text-xs text-gray-500">{c.label}</p>
              <p className={`text-2xl font-bold mt-1 ${c.color}`}>{c.value}</p>
            </div>
          ))}
        </div>

        {/* Timesheet Grid */}
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="p-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-800">Weekly Time Entry</h3>
            <button onClick={addRow} className="flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-700 font-medium">
              <Plus size={14} /> Add Row
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 w-48">Project</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500">Task</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 w-28">Type</th>
                  {days.map((d, i) => (
                    <th key={d} className="text-center px-3 py-3 text-xs font-semibold text-gray-500 w-20">
                      <div>{d}</div>
                      <div className="text-[10px] text-gray-400 font-normal">{dates[i]}</div>
                    </th>
                  ))}
                  <th className="text-center px-3 py-3 text-xs font-semibold text-gray-500 w-16">Total</th>
                  <th className="w-10" />
                </tr>
              </thead>
              <tbody>
                {rows.map(row => {
                  const rowTotal = row.hours.reduce((s, h) => s + h, 0);
                  return (
                    <tr key={row.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                      <td className="px-4 py-2">
                        <select className="w-full text-xs border border-gray-200 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500">
                          <option>iRoid HRMS</option>
                          <option>Internal</option>
                          <option>Training</option>
                        </select>
                      </td>
                      <td className="px-4 py-2">
                        <input
                          type="text"
                          defaultValue={row.task}
                          className="w-full text-xs border border-gray-200 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
                          placeholder="Task description..."
                        />
                      </td>
                      <td className="px-4 py-2">
                        <select className="w-full text-xs border border-gray-200 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500">
                          <option>Development</option>
                          <option>Bug Fix</option>
                          <option>Review</option>
                          <option>Meeting</option>
                          <option>Testing</option>
                        </select>
                      </td>
                      {row.hours.map((h, di) => (
                        <td key={di} className="px-2 py-2 text-center">
                          <input
                            type="number"
                            min="0"
                            max="12"
                            step="0.5"
                            value={h}
                            onChange={e => updateHours(row.id, di, e.target.value)}
                            className={`w-14 text-center text-xs border rounded px-1 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500 ${h > 8 ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}
                          />
                        </td>
                      ))}
                      <td className="px-3 py-2 text-center">
                        <span className={`text-xs font-bold ${rowTotal > 40 ? 'text-red-600' : 'text-gray-800'}`}>{rowTotal.toFixed(1)}h</span>
                      </td>
                      <td className="px-2 py-2">
                        <button onClick={() => removeRow(row.id)} className="text-gray-300 hover:text-red-500 transition-colors">
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="bg-gray-50 border-t border-gray-200">
                  <td colSpan={3} className="px-4 py-3 text-xs font-bold text-gray-700">Daily Total</td>
                  {dayTotals.map((t, i) => (
                    <td key={i} className="px-2 py-3 text-center">
                      <span className={`text-xs font-bold ${t > 8 ? 'text-red-600' : t === 0 ? 'text-gray-300' : 'text-gray-800'}`}>{t.toFixed(1)}h</span>
                    </td>
                  ))}
                  <td className="px-3 py-3 text-center">
                    <span className="text-xs font-bold text-blue-700">{grandTotal.toFixed(1)}h</span>
                  </td>
                  <td />
                </tr>
              </tfoot>
            </table>
          </div>
          <div className="p-4 flex items-center justify-between border-t border-gray-100">
            <p className="text-xs text-gray-500">
              {grandTotal < 40 ? `⚠️ ${(40 - grandTotal).toFixed(1)}h below standard 40h week` : '✅ Standard hours met'}
            </p>
            <div className="flex gap-2">
              <button className="px-4 py-2 border border-gray-200 text-gray-700 rounded-lg text-xs font-medium hover:bg-gray-50 transition-colors">Save Draft</button>
              <button
                onClick={() => setSubmitted(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-medium hover:bg-blue-700 transition-colors"
              >
                <Send size={13} /> Submit for Approval
              </button>
            </div>
          </div>
        </div>

        {/* Weekly Hours Chart */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h3 className="text-sm font-semibold text-gray-800 mb-4">Weekly Hours Trend</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={weeklyChart} barSize={16}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="week" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="logged" fill="#3b82f6" name="Logged" radius={[3, 3, 0, 0]} />
              <Bar dataKey="billable" fill="#22c55e" name="Billable" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Past Timesheets */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h3 className="text-sm font-semibold text-gray-800 mb-4">Past Timesheets</h3>
          <div className="space-y-2">
            {pastTimesheets.map((ts, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                <div>
                  <p className="text-sm font-medium text-gray-800">{ts.week}</p>
                  <p className="text-xs text-gray-500 mt-0.5">Submitted {ts.date} · Reviewed by {ts.approver}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-gray-700">{ts.total}</span>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColor[ts.status]}`}>{ts.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
