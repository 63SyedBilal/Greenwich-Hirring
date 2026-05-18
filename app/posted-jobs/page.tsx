'use client';

import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { JobCard } from '@/components/cards/JobCard';
import { SearchInput } from '@/components/ui/SearchInput';
import { JOBS_DATA } from '@/data/mock';
import { Plus } from 'lucide-react';
import { ChevronDown } from 'lucide-react';

export default function PostedJobsPage() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  return (
    <MainLayout>
      <SectionHeader
        title="Posted Jobs"
        subtitle="Manage all job postings and hiring positions"
        actionButton={{
          label: 'Add Job Post',
          icon: <Plus size={18} />,
          onClick: () => setShowAddModal(true),
        }}
      />

      {/* Search and Filter */}
      <div className="mb-4 flex gap-4 flex-wrap justify-between">
        <SearchInput placeholder="Search jobs..." />
        <div className="flex gap-1">


          <button className="px-2 py-2 border border-[#0000001F] rounded-[12px] text-sm font-medium text-[#00000099] hover:bg-gray-50 transition-colors">
            Sort
          </button>
          <button className="px-2 py-2 border border-[#0000001F] rounded-[12px] text-sm font-medium text-[#00000099] hover:bg-gray-50 transition-colors flex items-center gap-2">
            Select Filed
            <ChevronDown size={14} />
          </button>
          <button className="px-2 py-2 border border-[#0000001F] rounded-[12px] text-sm font-medium text-[#00000099] hover:bg-gray-50 transition-colors flex items-center gap-2">
            Department
            <ChevronDown size={14} />
          </button>

        </div>
      </div>

      {/* Job Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
        {JOBS_DATA.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>

      {/* Add Job Post Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[12px] w-full max-w-[1151px]" style={{ padding: '24px' }}>
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl font-bold text-black">Post New Job</h2>
                <p className="text-sm text-gray-600">
                  Define a new role for the Finance department
                </p>
              </div>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setCurrentStep(1);
                }}
                className="text-black bg-gray-200 rounded-full size-8 w-8 h-8 flex items-center justify-center hover:bg-gray-100 "
              >
                ✕
              </button>
            </div>

            <form className="space-y-6">
              {/* Step 1: Full Job Details */}
              {currentStep === 1 && (
                <>
                  {/* Job Name and Short Description */}
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">
                        Job Name
                      </label>
                      <input
                        type="text"
                        placeholder="Assistant Professor"
                        className="w-full px-3 py-2 border border-[#0000003D] rounded-[12px] focus:outline-none focus:ring-1 focus:ring-[#7F0200] focus:ring-opacity-20"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">
                        Short Description
                      </label>
                      <input
                        type="text"
                        placeholder="About job"
                        maxLength={350}
                        className="w-full px-3 py-2 border border-[#0000003D] rounded-[12px] focus:outline-none focus:ring-1 focus:ring-[#7F0200] focus:ring-opacity-20"
                      />
                      <p className="text-xs text-gray-500 mt-1">max 350 words</p>
                    </div>
                  </div>

                  {/* Job Type and Location */}
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">
                        Job Type
                      </label>
                      <div className="flex gap-3 flex-wrap">
                        {['Onsite', 'Contract', 'Online', 'Part time'].map((type) => (
                          <label
                            key={type}
                            className="flex items-center gap-2 px-4 py-2.5 border border-[#0000003D] rounded-[12px] cursor-pointer hover:border-[#7F0200] transition-colors"
                          >
                            <input
                              type="radio"
                              name="jobType"
                              value={type}
                              defaultChecked={type === 'Onsite'}
                              className="w-5 h-5 accent-[#7F0200]"
                            />
                            <span className="text-sm font-medium text-black">{type}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">
                        Location
                      </label>
                      <input
                        type="text"
                        placeholder="Enter location"
                        className="w-full px-3 py-2 border border-[#0000003D] rounded-[12px] focus:outline-none focus:ring-1 focus:ring-[#7F0200] focus:ring-opacity-20"
                      />
                    </div>
                  </div>

                  {/* Department Name and Field of Study */}
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">
                        Department Name
                      </label>
                      <select className="w-full px-3 py-2 border border-[#0000003D] rounded-[12px] focus:outline-none focus:ring-1 focus:ring-[#7F0200] focus:ring-opacity-20">
                        <option>Computer Science</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">
                        Field of Study
                      </label>
                      <input
                        type="text"
                        placeholder="Enter field of study"
                        className="w-full px-3 py-2 border border-[#0000003D] rounded-[12px] focus:outline-none focus:ring-1 focus:ring-[#7F0200] focus:ring-opacity-20"
                      />
                    </div>
                  </div>

                  {/* Subject to Teach and Budget of Post */}
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">
                        Subject to Teach
                      </label>
                      <select className="w-full px-3 py-2 border border-[#0000003D] rounded-[12px] focus:outline-none focus:ring-1 focus:ring-[#7F0200] focus:ring-opacity-20">
                        <option>IT Essentials</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">
                        Budget of Post
                      </label>
                      <input
                        type="text"
                        placeholder="120K to 180K"
                        className="w-full px-3 py-2 border border-[#0000003D] rounded-[12px] focus:outline-none focus:ring-1 focus:ring-[#7F0200] focus:ring-opacity-20"
                      />
                    </div>
                  </div>

                  {/* Hiring Mode and Academic Qualifications */}
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">
                        Hiring Mode
                      </label>
                      <div className="flex gap-3 flex-wrap">
                        {['Urgent', 'Normal', 'Closed'].map((mode) => (
                          <label
                            key={mode}
                            className="flex items-center gap-2 px-4 py-2.5 border border-[#0000003D] rounded-[12px] cursor-pointer hover:border-[#7F0200] transition-colors"
                          >
                            <input
                              type="radio"
                              name="hiringMode"
                              value={mode}
                              defaultChecked={mode === 'Urgent'}
                              className="w-5 h-5 accent-[#7F0200]"
                            />
                            <span className="text-sm font-medium text-black">{mode}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">
                        Academic Qualifications
                      </label>
                      <div className="flex gap-3 flex-wrap">
                        {['Master in Related Field', 'DAE', 'Certification'].map((qual) => (
                          <label
                            key={qual}
                            className="flex items-center gap-2 px-4 py-2.5 border border-[#0000003D] rounded-[12px] cursor-pointer hover:border-[#7F0200] transition-colors"
                          >
                            <input
                              type="radio"
                              name="qualification"
                              value={qual}
                              defaultChecked={qual === 'Master in Related Field'}
                              className="w-5 h-5 accent-[#7F0200]"
                            />
                            <span className="text-sm font-medium text-black">{qual}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* Step 2: Job Description */}
              {currentStep === 2 && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      Job Description
                    </label>
                    <textarea
                      placeholder="Add Job Description here...."
                      rows={3}
                      className="w-full px-3 py-2 border border-[#0000003D] rounded-[12px] focus:outline-none focus:ring-1 focus:ring-[#7F0200] focus:ring-opacity-20 resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      Description
                    </label>
                    <textarea
                      placeholder="Add Job Description here...."
                      rows={4}
                      className="w-full px-3 py-2 border border-[#0000003D] rounded-[12px] focus:outline-none focus:ring-1 focus:ring-[#7F0200] focus:ring-opacity-20 resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      Skills Required
                    </label>
                    <textarea
                      placeholder="Add Job Description here...."
                      rows={4}
                      className="w-full px-3 py-2 border border-[#0000003D] rounded-[12px] focus:outline-none focus:ring-1 focus:ring-[#7F0200] focus:ring-opacity-20 resize-none"
                    />
                  </div>
                </>
              )}

              {/* Step 3: Additional Details */}
              {currentStep === 3 && (
                <>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">
                        Application Deadline
                      </label>
                      <input
                        type="text"
                        placeholder="Pick Application deadline here"
                        className="w-full px-3 py-2 border border-[#0000003D] rounded-[12px] focus:outline-none focus:ring-1 focus:ring-[#7F0200] focus:ring-opacity-20"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-black mb-2">
                        Number of Positions
                      </label>
                      <input
                        type="text"
                        placeholder="03"
                        className="w-full px-3 py-2 border border-[#0000003D] rounded-[12px] focus:outline-none focus:ring-1 focus:ring-[#7F0200] focus:ring-opacity-20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      Important Notes
                    </label>
                    <textarea
                      placeholder="Notes Here"
                      rows={5}
                      className="w-full px-3 py-2 border border-[#0000003D] rounded-[12px] focus:outline-none focus:ring-1 focus:ring-[#7F0200] focus:ring-opacity-20 resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      Important Notes
                    </label>
                    <textarea
                      placeholder="Notes Here"
                      rows={5}
                      className="w-full px-3 py-2 border border-[#0000003D] rounded-[12px] focus:outline-none focus:ring-1 focus:ring-[#7F0200] focus:ring-opacity-20 resize-none"
                    />
                  </div>
                </>
              )}

              <div className="flex gap-4">
                {currentStep > 1 && (
                  <button
                    type="button"
                    onClick={() => setCurrentStep(currentStep - 1)}
                    className="flex-1 h-[50px] border border-[#0000003D] rounded-[12px] text-black font-semibold hover:bg-gray-50 transition-colors"
                  >
                    Back
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    if (currentStep < 3) setCurrentStep(currentStep + 1);
                    else {
                      setShowAddModal(false);
                      setCurrentStep(1);
                    }
                  }}
                  className="flex-1 h-[50px] bg-black rounded-[12px] text-white font-semibold hover:bg-gray-900 transition-colors"
                >
                  {currentStep === 3 ? 'Save & Close' : 'Next'}
                </button>
              </div>
            </form>

            {/* Progress indicator */}
            <div className="flex gap-2 justify-center mt-6">
              {[1, 2, 3].map((step) => (
                <div
                  key={step}
                  className={`w-10 h-1 rounded-full transition-colors ${currentStep >= step ? 'bg-[#7F0200]' : 'bg-[#C21E1C0F]'
                    }`}
                ></div>
              ))}
            </div>
          </div>
        </div>
      )}
    </MainLayout>
  );
}
