'use client';

import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { DepartmentCard } from '@/components/cards/DepartmentCard';
import { SearchInput } from '@/components/ui/SearchInput';
import { DEPARTMENTS_DATA } from '@/data/mock';
import { Plus } from 'lucide-react';

export default function DepartmentPage() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  return (
    <MainLayout>
      <SectionHeader
        title="Department"
        subtitle="Manage all departments, their fields, and subjects.."
        actionButton={{
          label: 'Add New Department',
          icon: <Plus size={18} />,
          onClick: () => {
            setShowAddModal(true);
            setCurrentStep(1);
          },
        }}
      />

     

      {/* Department Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
        {DEPARTMENTS_DATA.map((dept) => (
          <DepartmentCard key={dept.id} department={dept} />
        ))}
      </div>

      {/* Add Department Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-2">
          <div className="bg-white rounded-[12px] w-full max-w-2xl" style={{ padding: '24px' }}>
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-bold text-black">
                  {currentStep === 1 ? 'Add New Department' : currentStep === 2 ? 'Add New Department > Add New Field' : 'Add New Department > Add New Field'}
                </h2>
                <p className="text-sm text-gray-600">
                  Specify the responsibilities for the Analyst team.
                </p>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-black bg-gray-200 rounded-full size-8 w-8 h-8 flex items-center justify-center hover:bg-gray-100"
              >
                ✕
              </button>
            </div>

            <form className="space-y-6">
              {/* Step 1: Add New Department */}
              {currentStep === 1 && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      Select Campus
                    </label>
                    <select className="w-full px-4 py-3 border border-[#0000003D] rounded-[12px] focus:outline-none focus:ring-2 focus:ring-[#7F0200] focus:ring-opacity-20">
                      <option value="">-- Select Campus --</option>
                      <option value="karachi">Pakistan Karachi Campus</option>
                      <option value="lahore">Pakistan Lahore Campus</option>
                      <option value="islamabad">Pakistan Islamabad Campus</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      Department Name
                    </label>
                    <input
                      type="text"
                      placeholder="Software Engineer"
                      className="w-full px-4 py-3 border border-[#0000003D] rounded-[12px] focus:outline-none focus:ring-2 focus:ring-[#7F0200] focus:ring-opacity-20"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      Department Description
                    </label>
                    <input
                      type="text"
                      placeholder="Enter department description"
                      className="w-full px-4 py-3 border border-[#0000003D] rounded-[12px] focus:outline-none focus:ring-2 focus:ring-[#7F0200] focus:ring-opacity-20"
                    />
                  </div>
                </>
              )}

              {/* Step 2: Add New Field */}
              {currentStep === 2 && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      Add field name
                    </label>
                    <input
                      type="text"
                      placeholder="Software Engineer"
                      className="w-full px-4 py-3 border border-[#0000003D] rounded-[12px] focus:outline-none focus:ring-2 focus:ring-[#7F0200] focus:ring-opacity-20"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      Field description
                    </label>
                    <input
                      type="text"
                      placeholder="Enter field description"
                      className="w-full px-4 py-3 border border-[#0000003D] rounded-[12px] focus:outline-none focus:ring-2 focus:ring-[#7F0200] focus:ring-opacity-20"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => {}}
                    className="w-full h-[50px] border border-[#0000003D] rounded-[12px] text-black font-semibold hover:bg-gray-50 transition-colors"
                  >
                    Add more Field
                  </button>
                </>
              )}

              {/* Step 3: Confirmation */}
              {currentStep === 3 && (
                <div className="py-4">
                  <p className="text-sm text-gray-600 text-center">
                    Review your entries and click Save & Close to complete
                  </p>
                </div>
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
                    if (currentStep < 3) {
                      setCurrentStep(currentStep + 1);
                    } else {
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
            <div className="flex gap-2 justify-center mt-8">
              {[1, 2, 3].map((step) => (
                <div
                  key={step}
                  className={`w-10 h-1 rounded-full transition-colors ${
                    currentStep >= step ? 'bg-[#7F0200]' : 'bg-[#C21E1C0F]'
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
