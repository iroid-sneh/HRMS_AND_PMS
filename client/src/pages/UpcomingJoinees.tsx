import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  MoreVertical,
  Calendar,
  DollarSign,
  Clock,
  X } from
'lucide-react';
import { mockCandidates } from '../data/mockData';
import { Candidate, CandidateStatus, EmployeeType } from '../types';
import { OnboardingChecklist } from '../components/OnboardingChecklist';
export function UpcomingJoinees() {
  const [candidates, setCandidates] = useState<Candidate[]>(mockCandidates);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(
    null
  );
  const [isChecklistOpen, setIsChecklistOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newHire, setNewHire] = useState({
    name: '',
    role: '',
    joiningDate: '',
    type: 'Fresher' as EmployeeType,
    compensation: '',
    probationPeriod: '3 months',
    agreementTime: '1 year'
  });
  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const candidate: Candidate = {
      id: `c${Date.now()}`,
      name: newHire.name,
      role: newHire.role,
      type: newHire.type,
      joiningDate: newHire.joiningDate,
      compensation: Number(newHire.compensation),
      probationPeriod: newHire.probationPeriod,
      agreementTime: newHire.agreementTime,
      status: 'Hired',
      tasksCompleted: 0,
      totalTasks: 5,
      avatar: `https://i.pravatar.cc/150?u=${Date.now()}`
    };
    setCandidates([candidate, ...candidates]);
    setIsAddModalOpen(false);
    setNewHire({
      name: '',
      role: '',
      joiningDate: '',
      type: 'Fresher',
      compensation: '',
      probationPeriod: '3 months',
      agreementTime: '1 year'
    });
  };
  const columns: {
    id: CandidateStatus;
    title: string;
  }[] = [
  {
    id: 'Hired',
    title: 'Hired'
  },
  {
    id: 'Onboarding Tasks',
    title: 'Onboarding Tasks'
  },
  {
    id: 'Ready to Join',
    title: 'Ready to Join'
  }];

  const handleDragStart = (e: React.DragEvent, id: string) => {
    setDraggedId(id);
    e.dataTransfer.effectAllowed = 'move';
    // Transparent drag image
    const img = new Image();
    img.src =
    'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
    e.dataTransfer.setDragImage(img, 0, 0);
  };
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };
  const handleDrop = (e: React.DragEvent, status: CandidateStatus) => {
    e.preventDefault();
    if (!draggedId) return;
    setCandidates((prev) =>
    prev.map((c) =>
    c.id === draggedId ?
    {
      ...c,
      status
    } :
    c
    )
    );
    setDraggedId(null);
  };
  const openChecklist = (candidate: Candidate) => {
    setSelectedCandidate(candidate);
    setIsChecklistOpen(true);
  };
  const updateTasks = (candidateId: string, completedTasks: number) => {
    setCandidates((prev) =>
    prev.map((c) => {
      if (c.id === candidateId) {
        const updated = {
          ...c,
          tasksCompleted: completedTasks
        };
        // Auto-move to Ready to Join if all tasks complete
        if (completedTasks === c.totalTasks && c.status !== 'Ready to Join') {
          updated.status = 'Ready to Join';
        }
        return updated;
      }
      return c;
    })
    );
  };
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Intern':
        return 'bg-purple-50 text-purple-700 border-purple-100';
      case 'Fresher':
        return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'Experienced':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-100';
    }
  };
  return (
    <div className="p-8 h-full flex flex-col">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-primary mb-2">
            Upcoming Joinees
          </h1>
          <p className="text-text-muted">
            Manage candidate onboarding pipeline.
          </p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="apple-btn-primary flex items-center gap-2">
          
          <Plus className="w-5 h-5" />
          Add New Hire
        </button>
      </div>

      <div className="flex-1 flex gap-6 overflow-x-auto pb-4 hide-scrollbar">
        {columns.map((column) => {
          const columnCandidates = candidates.filter(
            (c) => c.status === column.id
          );
          return (
            <div
              key={column.id}
              className="flex-1 min-w-[320px] max-w-[400px] bg-gray-50/50 rounded-3xl p-4 flex flex-col border border-gray-100"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, column.id)}>
              
              <div className="flex justify-between items-center mb-4 px-2">
                <h2 className="font-semibold text-primary">{column.title}</h2>
                <span className="bg-white text-text-muted text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
                  {columnCandidates.length}
                </span>
              </div>

              <div className="flex-1 overflow-y-auto space-y-4 hide-scrollbar pr-1">
                {columnCandidates.map((candidate) =>
                <motion.div
                  layoutId={candidate.id}
                  key={candidate.id}
                  draggable
                  onDragStart={(e: any) => handleDragStart(e, candidate.id)}
                  onDragEnd={() => setDraggedId(null)}
                  onClick={() => openChecklist(candidate)}
                  className={`apple-card p-5 cursor-grab active:cursor-grabbing border border-transparent hover:border-secondary/20 transition-all ${draggedId === candidate.id ? 'opacity-50 scale-95' : ''}`}>
                  
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <img
                        src={candidate.avatar}
                        alt={candidate.name}
                        className="w-10 h-10 rounded-full object-cover border border-gray-100" />
                      
                        <div>
                          <h3 className="font-semibold text-primary">
                            {candidate.name}
                          </h3>
                          <p className="text-xs text-text-muted">
                            {candidate.role}
                          </p>
                        </div>
                      </div>
                      <button className="text-gray-400 hover:text-primary transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      <span
                      className={`text-[10px] font-bold px-2 py-1 rounded-md border uppercase tracking-wider ${getTypeColor(candidate.type)}`}>
                      
                        {candidate.type}
                      </span>
                      <span className="text-[11px] font-medium px-2 py-1 rounded-md bg-gray-50 text-gray-600 border border-gray-100 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(candidate.joiningDate).toLocaleDateString(
                        undefined,
                        {
                          month: 'short',
                          day: 'numeric'
                        }
                      )}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-medium">
                        <span className="text-text-muted">Task Completion</span>
                        <span
                        className={
                        candidate.tasksCompleted === candidate.totalTasks ?
                        'text-green-600' :
                        'text-primary'
                        }>
                        
                          {candidate.tasksCompleted}/{candidate.totalTasks}
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                        <div
                        className={`h-full rounded-full transition-all duration-500 ${candidate.tasksCompleted === candidate.totalTasks ? 'bg-green-500' : 'bg-secondary'}`}
                        style={{
                          width: `${candidate.tasksCompleted / candidate.totalTasks * 100}%`
                        }} />
                      
                      </div>
                    </div>
                  </motion.div>
                )}

                {columnCandidates.length === 0 &&
                <div className="h-32 border-2 border-dashed border-gray-200 rounded-2xl flex items-center justify-center text-gray-400 text-sm font-medium">
                    Drop here
                  </div>
                }
              </div>
            </div>);

        })}
      </div>

      <OnboardingChecklist
        isOpen={isChecklistOpen}
        onClose={() => setIsChecklistOpen(false)}
        candidate={selectedCandidate}
        onUpdateTasks={updateTasks} />
      

      <AnimatePresence>
        {isAddModalOpen &&
        <>
            <motion.div
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            exit={{
              opacity: 0
            }}
            className="fixed inset-0 bg-gray-900/20 backdrop-blur-sm z-40"
            onClick={() => setIsAddModalOpen(false)} />
          
            <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
              y: 20
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              scale: 0.95,
              y: 20
            }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-white rounded-[24px] shadow-modal z-50 overflow-hidden flex flex-col max-h-[90vh]">
            
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0 z-10">
                <div>
                  <h2 className="text-xl font-bold text-primary">
                    Add New Hire
                  </h2>
                  <p className="text-sm text-text-muted mt-1">
                    Enter candidate details to begin onboarding.
                  </p>
                </div>
                <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
                
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto hide-scrollbar">
                <form
                id="add-hire-form"
                onSubmit={handleAddSubmit}
                className="space-y-5">
                
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">
                      Full Name
                    </label>
                    <input
                    required
                    type="text"
                    value={newHire.name}
                    onChange={(e) =>
                    setNewHire({
                      ...newHire,
                      name: e.target.value
                    })
                    }
                    className="apple-input"
                    placeholder="e.g. Jane Doe" />
                  
                  </div>

                  <div className="grid grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">
                        Role
                      </label>
                      <input
                      required
                      type="text"
                      value={newHire.role}
                      onChange={(e) =>
                      setNewHire({
                        ...newHire,
                        role: e.target.value
                      })
                      }
                      className="apple-input"
                      placeholder="e.g. Frontend Developer" />
                    
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">
                        Joining Date
                      </label>
                      <input
                      required
                      type="date"
                      value={newHire.joiningDate}
                      onChange={(e) =>
                      setNewHire({
                        ...newHire,
                        joiningDate: e.target.value
                      })
                      }
                      className="apple-input" />
                    
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">
                        Type
                      </label>
                      <select
                      value={newHire.type}
                      onChange={(e) =>
                      setNewHire({
                        ...newHire,
                        type: e.target.value as EmployeeType
                      })
                      }
                      className="apple-input">
                      
                        <option value="Intern">Intern</option>
                        <option value="Fresher">Fresher</option>
                        <option value="Experienced">Experienced</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">
                        Compensation
                      </label>
                      <input
                      required
                      type="number"
                      value={newHire.compensation}
                      onChange={(e) =>
                      setNewHire({
                        ...newHire,
                        compensation: e.target.value
                      })
                      }
                      className="apple-input"
                      placeholder="e.g. 60000" />
                    
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">
                        Probation Period
                      </label>
                      <select
                      value={newHire.probationPeriod}
                      onChange={(e) =>
                      setNewHire({
                        ...newHire,
                        probationPeriod: e.target.value
                      })
                      }
                      className="apple-input">
                      
                        <option value="3 months">3 months</option>
                        <option value="6 months">6 months</option>
                        <option value="N/A">N/A</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">
                        Agreement Time
                      </label>
                      <select
                      value={newHire.agreementTime}
                      onChange={(e) =>
                      setNewHire({
                        ...newHire,
                        agreementTime: e.target.value
                      })
                      }
                      className="apple-input">
                      
                        <option value="6 months">6 months</option>
                        <option value="1 year">1 year</option>
                        <option value="2 years">2 years</option>
                      </select>
                    </div>
                  </div>
                </form>
              </div>

              <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
                <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="apple-btn-secondary">
                
                  Cancel
                </button>
                <button
                type="submit"
                form="add-hire-form"
                className="apple-btn-primary">
                
                  Add Candidate
                </button>
              </div>
            </motion.div>
          </>
        }
      </AnimatePresence>
    </div>);

}