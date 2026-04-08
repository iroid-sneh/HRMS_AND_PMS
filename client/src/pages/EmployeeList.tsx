import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, MoreHorizontal, Download } from 'lucide-react';
import { mockEmployees } from '../data/mockData';
export function EmployeeList() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const departments = [
  'All',
  ...new Set(mockEmployees.map((e) => e.department))];

  const filteredEmployees = mockEmployees.filter((emp) => {
    const matchesSearch =
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.designation.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept =
    departmentFilter === 'All' || emp.department === departmentFilter;
    return matchesSearch && matchesDept;
  });
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-50 text-green-700 border-green-100';
      case 'On Leave':
        return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'Notice Period':
        return 'bg-red-50 text-red-700 border-red-100';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-100';
    }
  };
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-primary mb-2">
            Employee Directory
          </h1>
          <p className="text-text-muted">Manage your active workforce.</p>
        </div>
        <button className="apple-btn-secondary flex items-center gap-2">
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </div>

      <div className="apple-card mb-8">
        <div className="p-4 border-b border-gray-50 flex flex-col sm:flex-row gap-4 justify-between items-center bg-white">
          <div className="relative w-full sm:w-96">
            <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by name or role..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="apple-input pl-11" />
            
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="apple-input py-2">
              
              {departments.map((dept) =>
              <option key={dept} value={dept}>
                  {dept} Department
                </option>
              )}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 text-text-muted text-sm border-b border-gray-100">
                <th className="px-6 py-4 font-medium">Employee</th>
                <th className="px-6 py-4 font-medium">Department</th>
                <th className="px-6 py-4 font-medium">Joining Date</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((employee, index) =>
              <tr
                key={employee.id}
                onClick={() => navigate(`/employees/${employee.id}`)}
                className={`border-b border-gray-50 hover:bg-alice/50 transition-colors cursor-pointer group ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}`}>
                
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                      src={employee.avatar}
                      alt={employee.name}
                      className="w-10 h-10 rounded-full object-cover border border-gray-100" />
                    
                      <div>
                        <p className="font-semibold text-primary">
                          {employee.name}
                        </p>
                        <p className="text-xs text-text-muted">
                          {employee.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-700">
                      {employee.department}
                    </p>
                    <p className="text-xs text-text-muted">
                      {employee.designation}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-gray-700">
                      {new Date(employee.joiningDate).toLocaleDateString(
                      'en-US',
                      {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      }
                    )}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <span
                    className={`text-xs font-bold px-3 py-1 rounded-full border ${getStatusColor(employee.status)}`}>
                    
                      {employee.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-gray-400 hover:text-primary rounded-lg hover:bg-gray-100 transition-colors opacity-0 group-hover:opacity-100">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {filteredEmployees.length === 0 &&
          <div className="p-12 text-center text-text-muted">
              No employees found matching your criteria.
            </div>
          }
        </div>
      </div>
    </div>);

}