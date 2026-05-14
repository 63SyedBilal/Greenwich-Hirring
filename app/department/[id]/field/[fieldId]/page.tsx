'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MainLayout } from '@/components/layout/MainLayout';
import { SearchInput } from '@/components/ui/SearchInput';
import { DEPARTMENTS_DATA, FIELDS_DATA, COURSES_DATA } from '@/data/mock';
import { Plus, ChevronLeft, X } from 'lucide-react';

export default function FieldDetailPage({
  params,
}: {
  params: { id: string; fieldId: string };
}) {
  const [showAddModal, setShowAddModal] = useState(false);
  const department = DEPARTMENTS_DATA.find((d) => d.id === params.id);
  const field = FIELDS_DATA.find((f) => f.id === params.fieldId);
  const courses = COURSES_DATA.filter((c) => c.fieldId === params.fieldId);

  if (!department || !field) {
    return <MainLayout>Field not found</MainLayout>;
  }

  return (
    <MainLayout>
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-6 text-sm">
        <Link href="/department" className="text-gray-600 hover:text-black">
          Department
        </Link>
        <span className="text-gray-400">›</span>
        <Link
          href={`/department/${params.id}`}
          className="text-gray-600 hover:text-black"
        >
          {department.name}
        </Link>
        <span className="text-gray-400">›</span>
        <span className="text-black font-semibold">{field.name}</span>
      </div>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-3xl font-bold text-black">{field.name}</h1>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 border border-[#0000003D] rounded-[12px] hover:bg-gray-50"
          >
            <Plus size={18} />
            Add Subject
          </button>
        </div>
        <p className="text-gray-600">{field.description}</p>
      </div>

      {/* Search */}
      <div className="mb-6 flex gap-4">
        <SearchInput placeholder="Search courses..." />
      </div>

      {/* Courses List */}
      <div className="space-y-4">
        {courses.map((course) => (
          <div
            key={course.id}
            className="flex items-center justify-between p-4 border border-[#0000001F] rounded-[12px] bg-white hover:shadow-sm transition-shadow"
            style={{
              height: '80px',
              padding: '19px 16px',
            }}
          >
            <div>
              <p className="text-sm font-medium text-black">{course.name}</p>
            </div>
            <button
              className="px-3 py-2 text-sm font-medium text-black border border-[#0000001F] rounded-[12px] hover:bg-gray-50 transition-colors"
              style={{
                width: '150px',
                height: '49px',
              }}
            >
              {course.name}
            </button>
          </div>
        ))}
      </div>

      {/* Add Subject Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[12px] w-full max-w-2xl" style={{ padding: '24px' }}>
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-bold text-black">Add New Subject</h2>
                <p className="text-sm text-gray-600">
                  Define a new role for the Finance department
                </p>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>
            </div>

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
                type="submit"
                className="w-full h-[50px] bg-black rounded-[12px] text-white font-semibold hover:bg-gray-900 transition-colors"
              >
                Next
              </button>
            </form>

            {/* Progress indicator */}
            <div className="flex gap-2 justify-center mt-8">
              <div className="w-10 h-1 bg-[#7F0200] rounded-full"></div>
              <div className="w-10 h-1 bg-[#C21E1C0F] rounded-full"></div>
            </div>
          </div>
        </div>
      )}
    </MainLayout>
  );
}
