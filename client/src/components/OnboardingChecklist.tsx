import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, CheckCircle2, Circle, Copy, Check } from 'lucide-react';
import { Candidate } from '../types';
interface OnboardingChecklistProps {
  isOpen: boolean;
  onClose: () => void;
  candidate: Candidate | null;
  onUpdateTasks: (candidateId: string, completedTasks: number) => void;
}
export function OnboardingChecklist({
  isOpen,
  onClose,
  candidate,
  onUpdateTasks
}: OnboardingChecklistProps) {
  const [copied, setCopied] = useState(false);
  const [tasks, setTasks] = useState({
    documents: false,
    it: false,
    inventory: false,
    profile: false,
    org: false
  });
  if (!candidate) return null;
  const completedCount = Object.values(tasks).filter(Boolean).length;
  const totalTasks = 5;
  const progress = completedCount / totalTasks * 100;
  const handleTaskToggle = (key: keyof typeof tasks) => {
    const newTasks = {
      ...tasks,
      [key]: !tasks[key]
    };
    setTasks(newTasks);
    const newCompletedCount = Object.values(newTasks).filter(Boolean).length;
    onUpdateTasks(candidate.id, newCompletedCount);
  };
  const handleCopyLink = () => {
    navigator.clipboard.writeText(
      `${window.location.origin}/self-service?id=${candidate.id}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <AnimatePresence>
      {isOpen &&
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
          onClick={onClose} />
        
          <motion.div
          initial={{
            x: '100%'
          }}
          animate={{
            x: 0
          }}
          exit={{
            x: '100%'
          }}
          transition={{
            type: 'spring',
            damping: 25,
            stiffness: 200
          }}
          className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl z-50 flex flex-col border-l border-gray-100">
          
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0 z-10">
              <div>
                <h2 className="text-xl font-bold text-primary">
                  Onboarding Checklist
                </h2>
                <p className="text-sm text-text-muted mt-1">
                  For {candidate.name}
                </p>
              </div>
              <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
              
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8 hide-scrollbar">
              {/* Progress Section */}
              <div className="bg-alice rounded-2xl p-5">
                <div className="flex justify-between items-end mb-3">
                  <div>
                    <p className="text-sm font-medium text-primary mb-1">
                      Overall Progress
                    </p>
                    <p className="text-2xl font-bold text-primary">
                      {completedCount}/{totalTasks}
                    </p>
                  </div>
                  <span className="text-sm font-medium text-secondary">
                    {Math.round(progress)}%
                  </span>
                </div>
                <div className="h-2 w-full bg-white rounded-full overflow-hidden">
                  <motion.div
                  className="h-full bg-secondary rounded-full"
                  initial={{
                    width: 0
                  }}
                  animate={{
                    width: `${progress}%`
                  }}
                  transition={{
                    duration: 0.5
                  }} />
                
                </div>
              </div>

              {/* Tasks List */}
              <div className="space-y-6">
                {/* Document Management */}
                <div className="space-y-3">
                  <div
                  className="flex items-center gap-3 cursor-pointer group"
                  onClick={() => handleTaskToggle('documents')}>
                  
                    {tasks.documents ?
                  <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0" /> :

                  <Circle className="w-6 h-6 text-gray-300 group-hover:text-primary transition-colors flex-shrink-0" />
                  }
                    <h3
                    className={`font-semibold text-lg ${tasks.documents ? 'text-gray-500 line-through' : 'text-primary'}`}>
                    
                      Document Management
                    </h3>
                  </div>
                  {!tasks.documents &&
                <div className="pl-9 space-y-3">
                      <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors cursor-pointer">
                        <Upload className="w-6 h-6 text-gray-400 mb-2" />
                        <p className="text-sm font-medium text-primary">
                          Upload Agreement
                        </p>
                        <p className="text-xs text-text-muted mt-1">
                          PDF, DOCX up to 10MB
                        </p>
                      </div>
                    </div>
                }
                </div>

                {/* IT Provisioning */}
                <div className="space-y-3">
                  <div
                  className="flex items-center gap-3 cursor-pointer group"
                  onClick={() => handleTaskToggle('it')}>
                  
                    {tasks.it ?
                  <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0" /> :

                  <Circle className="w-6 h-6 text-gray-300 group-hover:text-primary transition-colors flex-shrink-0" />
                  }
                    <h3
                    className={`font-semibold text-lg ${tasks.it ? 'text-gray-500 line-through' : 'text-primary'}`}>
                    
                      IT Provisioning
                    </h3>
                  </div>
                  {!tasks.it &&
                <div className="pl-9 space-y-2">
                      <label className="flex items-center gap-3 p-3 border border-gray-100 rounded-xl hover:bg-gray-50 cursor-pointer">
                        <input
                      type="checkbox"
                      className="w-4 h-4 text-primary rounded border-gray-300 focus:ring-primary" />
                    
                        <span className="text-sm font-medium text-gray-700">
                          Create Email Account
                        </span>
                      </label>
                      <label className="flex items-center gap-3 p-3 border border-gray-100 rounded-xl hover:bg-gray-50 cursor-pointer">
                        <input
                      type="checkbox"
                      className="w-4 h-4 text-primary rounded border-gray-300 focus:ring-primary" />
                    
                        <span className="text-sm font-medium text-gray-700">
                          Slack Invite
                        </span>
                      </label>
                    </div>
                }
                </div>

                {/* Inventory */}
                <div className="space-y-3">
                  <div
                  className="flex items-center gap-3 cursor-pointer group"
                  onClick={() => handleTaskToggle('inventory')}>
                  
                    {tasks.inventory ?
                  <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0" /> :

                  <Circle className="w-6 h-6 text-gray-300 group-hover:text-primary transition-colors flex-shrink-0" />
                  }
                    <h3
                    className={`font-semibold text-lg ${tasks.inventory ? 'text-gray-500 line-through' : 'text-primary'}`}>
                    
                      Inventory Assignment
                    </h3>
                  </div>
                  {!tasks.inventory &&
                <div className="pl-9">
                      <select className="apple-input text-sm">
                        <option value="">Select Laptop Model...</option>
                        <option value="mac-m2">MacBook Air M2</option>
                        <option value="mac-m3">MacBook Pro M3</option>
                        <option value="win-dell">Dell XPS 15</option>
                      </select>
                    </div>
                }
                </div>

                {/* Profile Completion */}
                <div className="space-y-3">
                  <div
                  className="flex items-center gap-3 cursor-pointer group"
                  onClick={() => handleTaskToggle('profile')}>
                  
                    {tasks.profile ?
                  <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0" /> :

                  <Circle className="w-6 h-6 text-gray-300 group-hover:text-primary transition-colors flex-shrink-0" />
                  }
                    <h3
                    className={`font-semibold text-lg ${tasks.profile ? 'text-gray-500 line-through' : 'text-primary'}`}>
                    
                      Profile Completion
                    </h3>
                  </div>
                  {!tasks.profile &&
                <div className="pl-9">
                      <button
                    onClick={handleCopyLink}
                    className="w-full flex items-center justify-center gap-2 apple-btn-secondary py-3">
                    
                        {copied ?
                    <Check className="w-4 h-4" /> :

                    <Copy className="w-4 h-4" />
                    }
                        {copied ?
                    'Link Copied!' :
                    'Share Personal Details Form'}
                      </button>
                      <p className="text-xs text-text-muted mt-2 text-center">
                        Sends a link for the employee to fill out their details.
                      </p>
                    </div>
                }
                </div>

                {/* Org Mapping */}
                <div className="space-y-3">
                  <div
                  className="flex items-center gap-3 cursor-pointer group"
                  onClick={() => handleTaskToggle('org')}>
                  
                    {tasks.org ?
                  <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0" /> :

                  <Circle className="w-6 h-6 text-gray-300 group-hover:text-primary transition-colors flex-shrink-0" />
                  }
                    <h3
                    className={`font-semibold text-lg ${tasks.org ? 'text-gray-500 line-through' : 'text-primary'}`}>
                    
                      Org Mapping
                    </h3>
                  </div>
                  {!tasks.org &&
                <div className="pl-9 space-y-3">
                      <select className="apple-input text-sm">
                        <option value="">Select Department...</option>
                        <option value="eng">Engineering</option>
                        <option value="design">Design</option>
                        <option value="hr">HR</option>
                      </select>
                      <select className="apple-input text-sm">
                        <option value="">Select Reporting Manager...</option>
                        <option value="m1">Alex Rivera</option>
                        <option value="m2">Taylor Swift</option>
                      </select>
                    </div>
                }
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-100 bg-gray-50">
              <button
              className="w-full apple-btn-primary py-3 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={completedCount < totalTasks}>
              
                <CheckCircle2 className="w-5 h-5" />
                Activate Employee
              </button>
              {completedCount < totalTasks &&
            <p className="text-xs text-center text-text-muted mt-3">
                  Complete all tasks to activate this employee.
                </p>
            }
            </div>
          </motion.div>
        </>
      }
    </AnimatePresence>);

}