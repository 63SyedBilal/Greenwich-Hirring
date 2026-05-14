'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MainLayout } from '@/components/layout/MainLayout';
import { FieldCard } from '@/components/cards/FieldCard';
import { SearchInput } from '@/components/ui/SearchInput';
import { DEPARTMENTS_DATA, FIELDS_DATA } from '@/data/mock';
import { Plus, ChevronLeft } from 'lucide-react';

export default function DepartmentDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const [showAddModal, setShowAddModal] = useState(false);
  const department = DEPARTMENTS_DATA.find((d) => d.id === params.id);
  const fields = FIELDS_DATA.filter((f) => f.departmentId === params.id);

  if (!department) {
    return <MainLayout>Department not found</MainLayout>;
  }

  return (
    <MainLayout>
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-6">
        <Link href="/department" className="flex items-center gap-2 text-gray-600 hover:text-black">
          <ChevronLeft size={20} />
          <span>Department</span>
        </Link>
        <span className="text-gray-400">›</span>
        <span className="text-black font-semibold">{department.name}</span>
      </div>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-3xl font-bold text-black">{department.name}</h1>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 border border-[#0000003D] rounded-[12px] hover:bg-gray-50"
          >
            <Plus size={18} />
            Add New Fields
          </button>
        </div>
        <p className="text-gray-600">{department.description}</p>
      </div>

      {/* Search and Filter */}
      <div className="mb-6 flex gap-4">
        <SearchInput placeholder="Search fields..." />
        <button className="px-4 py-3 border border-[#0000003D] rounded-[12px] text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
          Filter
        </button>
      </div>

      {/* Fields Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {fields.map((field) => (
          <FieldCard key={field.id} field={field} />
        ))}
      </div>

      {/* Add Field Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[12px] w-full max-w-2xl" style={{ padding: '24px' }}>
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-bold text-black">Add New Field</h2>
                <p className="text-sm text-gray-600">
                  Specify the responsibilities for the Analyst team.
                </p>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ✕
              </button>
            </div>

            <form className="space-y-6">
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

              <button
                type="submit"
                className="w-full h-[50px] bg-black rounded-[12px] text-white font-semibold hover:bg-gray-900 transition-colors"
              >
                Save & Close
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
