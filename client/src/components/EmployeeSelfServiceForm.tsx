import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  User,
  Shield,
  Phone,
  HeartPulse,
  Check } from
'lucide-react';
export function EmployeeSelfServiceForm() {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const steps = [
  {
    id: 1,
    title: 'Personal',
    icon: User
  },
  {
    id: 2,
    title: 'Identity',
    icon: Shield
  },
  {
    id: 3,
    title: 'Contact',
    icon: Phone
  },
  {
    id: 4,
    title: 'Health',
    icon: HeartPulse
  }];

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 4) setStep(step + 1);else
    setIsSubmitted(true);
  };
  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };
  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-alice flex items-center justify-center p-4">
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          className="apple-card p-12 max-w-md w-full text-center">
          
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-green-500" />
          </div>
          <h2 className="text-2xl font-bold text-primary mb-2">
            Details Submitted
          </h2>
          <p className="text-text-muted mb-8">
            Thank you for completing your profile. HR will review your details
            shortly.
          </p>
          <button
            onClick={() => window.close()}
            className="apple-btn-primary w-full">
            
            Close Window
          </button>
        </motion.div>
      </div>);

  }
  return (
    <div className="min-h-screen bg-alice flex flex-col items-center py-12 px-4">
      <div className="w-full max-w-3xl mb-8 text-center">
        <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
          <span className="text-white font-bold text-2xl">i</span>
        </div>
        <h1 className="text-3xl font-bold text-primary mb-2">
          Welcome to iRoid
        </h1>
        <p className="text-text-muted">
          Please complete your employee profile to finalize onboarding.
        </p>
      </div>

      <div className="w-full max-w-3xl apple-card overflow-hidden">
        {/* Stepper Header */}
        <div className="bg-gray-50/50 border-b border-gray-100 p-6">
          <div className="flex justify-between relative">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -z-10 -translate-y-1/2"></div>
            <div
              className="absolute top-1/2 left-0 h-0.5 bg-secondary -z-10 -translate-y-1/2 transition-all duration-500"
              style={{
                width: `${(step - 1) / 3 * 100}%`
              }}>
            </div>

            {steps.map((s) =>
            <div
              key={s.id}
              className="flex flex-col items-center gap-2 bg-gray-50/50 px-2">
              
                <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${step > s.id ? 'bg-secondary border-secondary text-white' : step === s.id ? 'bg-white border-secondary text-secondary shadow-sm' : 'bg-white border-gray-200 text-gray-400'}`}>
                
                  {step > s.id ?
                <Check className="w-5 h-5" /> :

                <s.icon className="w-5 h-5" />
                }
                </div>
                <span
                className={`text-xs font-semibold ${step >= s.id ? 'text-primary' : 'text-gray-400'}`}>
                
                  {s.title}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Form Content */}
        <form onSubmit={handleNext} className="p-8">
          <AnimatePresence mode="wait">
            {step === 1 &&
            <motion.div
              key="step1"
              initial={{
                opacity: 0,
                x: 20
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              exit={{
                opacity: 0,
                x: -20
              }}
              className="space-y-6">
              
                <h2 className="text-xl font-semibold text-primary border-b border-gray-100 pb-4">
                  Personal Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">
                      Date of Birth <span className="text-red-500">*</span>
                    </label>
                    <input type="date" required className="apple-input" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">
                      Blood Group <span className="text-red-500">*</span>
                    </label>
                    <select required className="apple-input">
                      <option value="">Select...</option>
                      <option value="A+">A+</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B-">B-</option>
                      <option value="O+">O+</option>
                      <option value="O-">O-</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                    </select>
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-gray-700">
                      Anniversary Date (Optional)
                    </label>
                    <input type="date" className="apple-input" />
                    <p className="text-xs text-text-muted">
                      Leave blank if not applicable.
                    </p>
                  </div>
                </div>
              </motion.div>
            }

            {step === 2 &&
            <motion.div
              key="step2"
              initial={{
                opacity: 0,
                x: 20
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              exit={{
                opacity: 0,
                x: -20
              }}
              className="space-y-6">
              
                <h2 className="text-xl font-semibold text-primary border-b border-gray-100 pb-4">
                  Identity Documents
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">
                      PAN Number <span className="text-red-500">*</span>
                    </label>
                    <input
                    type="text"
                    required
                    placeholder="ABCDE1234F"
                    className="apple-input uppercase" />
                  
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">
                      Aadhar Number <span className="text-red-500">*</span>
                    </label>
                    <input
                    type="text"
                    required
                    placeholder="1234 5678 9012"
                    className="apple-input" />
                  
                  </div>
                </div>
              </motion.div>
            }

            {step === 3 &&
            <motion.div
              key="step3"
              initial={{
                opacity: 0,
                x: 20
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              exit={{
                opacity: 0,
                x: -20
              }}
              className="space-y-6">
              
                <h2 className="text-xl font-semibold text-primary border-b border-gray-100 pb-4">
                  Contact Details
                </h2>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">
                      Current Address <span className="text-red-500">*</span>
                    </label>
                    <textarea
                    required
                    rows={3}
                    className="apple-input"
                    placeholder="Full residential address...">
                  </textarea>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">
                        Emergency Contact 1{' '}
                        <span className="text-red-500">*</span>
                      </label>
                      <input
                      type="tel"
                      required
                      placeholder="Phone number"
                      className="apple-input mb-2" />
                    
                      <input
                      type="text"
                      required
                      placeholder="Relation (e.g., Father, Spouse)"
                      className="apple-input" />
                    
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">
                        Emergency Contact 2
                      </label>
                      <input
                      type="tel"
                      placeholder="Phone number"
                      className="apple-input mb-2" />
                    
                      <input
                      type="text"
                      placeholder="Relation"
                      className="apple-input" />
                    
                    </div>
                  </div>
                </div>
              </motion.div>
            }

            {step === 4 &&
            <motion.div
              key="step4"
              initial={{
                opacity: 0,
                x: 20
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              exit={{
                opacity: 0,
                x: -20
              }}
              className="space-y-6">
              
                <h2 className="text-xl font-semibold text-primary border-b border-gray-100 pb-4">
                  Health Information
                </h2>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">
                      Do you have any pre-existing health conditions?
                    </label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                        type="radio"
                        name="health"
                        value="no"
                        defaultChecked
                        className="text-primary focus:ring-primary" />
                      
                        <span className="text-sm">No</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                        type="radio"
                        name="health"
                        value="yes"
                        className="text-primary focus:ring-primary" />
                      
                        <span className="text-sm">Yes</span>
                      </label>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">
                      If yes, please provide details (Optional)
                    </label>
                    <textarea
                    rows={4}
                    className="apple-input"
                    placeholder="Any allergies, chronic conditions, or required accommodations...">
                  </textarea>
                  </div>
                </div>
              </motion.div>
            }
          </AnimatePresence>

          <div className="mt-8 pt-6 border-t border-gray-100 flex justify-between items-center">
            <button
              type="button"
              onClick={handlePrev}
              className={`apple-btn-secondary flex items-center gap-2 ${step === 1 ? 'invisible' : ''}`}>
              
              <ChevronLeft className="w-4 h-4" /> Back
            </button>

            <button
              type="submit"
              className="apple-btn-primary flex items-center gap-2">
              
              {step === 4 ? 'Submit Details' : 'Continue'}
              {step !== 4 && <ChevronRight className="w-4 h-4" />}
            </button>
          </div>
        </form>
      </div>
    </div>);

}