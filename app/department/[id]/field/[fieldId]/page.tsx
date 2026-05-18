'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MainLayout } from '@/components/layout/MainLayout';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { SearchInput } from '@/components/ui/SearchInput';
import { DEPARTMENTS_DATA, FIELDS_DATA, COURSES_DATA } from '@/data/mock';
import { Plus, ChevronLeft } from 'lucide-react';

export default function FieldDetailPage({
  params,
}: {
  params: any;
}) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const resolvedParams = (React as any).use ? (React as any).use(params) : params;
  const department = DEPARTMENTS_DATA.find((d) => d.id === resolvedParams.id);
  const field = FIELDS_DATA.find((f) => f.id === resolvedParams.fieldId);
  const courses = COURSES_DATA.filter((c) => c.fieldId === resolvedParams.fieldId);
  const filteredCourses = courses.filter((course) =>
    course.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!department || !field) {
    return <MainLayout>Field not found</MainLayout>;
  }

  return (
    <MainLayout>
      {/* Breadcrumb */}
      <div className="flex justify-between -mb-4">
        <div className="flex  gap-2  text-[22px]">
          <Link href="/department" className="text-gray-600 hover:text-black">
            Department
          </Link>
          <span className="text-gray-400">›</span>
          <Link
            href={`/department/${resolvedParams.id}`}
          >
            {department.name}
          </Link>
          <span >›</span>
          <span className="text-black font-semibold">{field.name}</span>
        </div>
        <div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 h-[50px] px-4 py-2.5 bg-[#F5F7F9] border border-dashed border-[#0000003D] rounded-[12px] hover:bg-gray-100 transition-colors"
          >
            <Plus size={18} />
            <span className="text-sm font-medium text-black">Add Subject</span>
          </button>
        </div>

      </div>
      <p className="text-gray-600 w-[500px]">
        The department seeks a qualified lecturer to teach programming, data structures, and emerging technologies.
      </p>
      {/* {search} */}
      <div className="mb-4 mt-4">
        <SearchInput
          placeholder="Search Subjects"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
        />
      </div>

      {/* Subjects List */}
      <div className="space-y-4">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <div key={course.id} className="bg-white border border-[#0000003D] rounded-[12px] p-5 flex items-center justify-between hover:shadow-md transition-shadow">
              <div>
                <h3 className="font-semibold text-black text-lg mb-1">{course.name}</h3>
                <p className="text-sm text-gray-500">
                  {/* Optionally, add course description here if available */}
                  {(() => {
                    switch (course.name) {
                      case 'Programming Fundamentals':
                        return 'Introduction to programming concepts, variables, loops, and basic problem-solving techniques.';
                      case 'Web Development Basics':
                        return 'Fundamentals of HTML, CSS, and JavaScript for building interactive websites.';
                      case 'Data Structures and Algorithms':
                        return 'Exploration of common data structures and algorithmic techniques for efficient problem solving.';
                      case 'User Experience Design':
                        return 'Principles of designing user-friendly interfaces and understanding user behavior.';
                      case 'Database Management Systems':
                        return 'Introduction to databases, SQL, and data modeling principles.';
                      case 'Mobile App Development':
                        return 'Overview of creating applications for mobile devices using popular frameworks.';
                      default:
                        return '';
                    }
                  })()}
                </p>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 border border-[#0000003D] rounded-[12px] text-sm font-medium text-black hover:bg-gray-50 transition-colors">
                <img src="/department-icon.png" alt="Course Outline" width={22} height={22} />
                Course Outline
              </button>
            </div>
          ))
        ) : (
          <div className="rounded-[12px] border border-[#0000003D] bg-white p-6 text-center text-gray-600">
            No subjects found for this field.
          </div>
        )}
      </div>

      {/* Add Subject Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-2">
          <div className="bg-white rounded-[12px] w-full max-w-2xl" style={{ padding: '24px' }}>
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-bold text-black">Add New Subject</h2>
                <p className="text-sm text-gray-600">
                  Define a new role for the Finance department
                </p>
              </div>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setCurrentStep(1);
                }}
                className="text-black bg-gray-200 rounded-full size-8 w-8 h-8 flex items-center justify-center hover:bg-gray-100"
              >
                ✕
              </button>
            </div>

            {/* Step 1: Subject Details Form */}
            {currentStep === 1 && (
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-black mb-2">
                    Department Name
                  </label>
                  <select className="w-full px-4 py-3 border border-[#0000003D] rounded-[12px] focus:outline-none focus:ring-2 focus:ring-[#7F0200] focus:ring-opacity-20">
                    <option>{department.name}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-black mb-2">
                    Field / Category
                  </label>
                  <select className="w-full px-4 py-3 border border-[#0000003D] rounded-[12px] focus:outline-none focus:ring-2 focus:ring-[#7F0200] focus:ring-opacity-20">
                    <option>{field.name}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-black mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="Enter Subject Name"
                    className="w-full px-4 py-3 border border-[#0000003D] rounded-[12px] focus:outline-none focus:ring-2 focus:ring-[#7F0200] focus:ring-opacity-20"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-black mb-2">
                    Subject Description
                  </label>
                  <input
                    type="text"
                    placeholder="Enter Subject Name"
                    className="w-full px-4 py-3 border border-[#0000003D] rounded-[12px] focus:outline-none focus:ring-2 focus:ring-[#7F0200] focus:ring-opacity-20"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="w-full h-[50px] bg-black rounded-[12px] text-white font-semibold hover:bg-gray-900 transition-colors"
                >
                  Next
                </button>
              </form>
            )}

            {/* Step 2: File Upload */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-black mb-4">
                    Subject Outline
                  </label>
                  <div className="border-2 border-dashed border-[#0000003D] rounded-[12px] p-8 text-center">
                    <div className="flex justify-center mb-4">
                      <svg
                        width="56"
                        height="56"
                        viewBox="0 0 56 56"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect x="14" y="8" width="28" height="40" rx="2" stroke="#000" strokeWidth="2" fill="none" />
                        <path d="M20 18H36" stroke="#000" strokeWidth="1.5" strokeLinecap="round" />
                        <path d="M20 26H36" stroke="#000" strokeWidth="1.5" strokeLinecap="round" />
                        <path d="M20 34H28" stroke="#000" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </div>
                    <p className="text-black font-medium mb-2">Upload a file or drag and drop</p>
                    <p className="text-sm text-gray-500">File size max be 30MB</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(1)}
                    className="flex-1 h-[50px] border border-[#0000003D] rounded-[12px] text-black font-semibold hover:bg-gray-50 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    className="flex-1 h-[50px] bg-black rounded-[12px] text-white font-semibold hover:bg-gray-900 transition-colors"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}

            {/* Progress indicator */}
            <div className="flex gap-2 justify-center mt-8">
              <div
                className={`w-10 h-1 rounded-full transition-colors ${
                  currentStep >= 1 ? 'bg-[#7F0200]' : 'bg-[#C21E1C0F]'
                }`}
              ></div>
              <div
                className={`w-10 h-1 rounded-full transition-colors ${
                  currentStep >= 2 ? 'bg-[#7F0200]' : 'bg-[#C21E1C0F]'
                }`}
              ></div>
            </div>
          </div>
        </div>
      )}
    </MainLayout>
  );
}
