'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MainLayout } from '@/components/layout/MainLayout';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { FieldCard } from '@/components/cards/FieldCard';
import { SearchInput } from '@/components/ui/SearchInput';
import { DEPARTMENTS_DATA, FIELDS_DATA } from '@/data/mock';
import { Plus } from 'lucide-react';

export default function DepartmentDetailPage({ params }: { params: any }) {
  const [showAddModal, setShowAddModal] = useState(false);

  // `params` may be a Promise in this Next.js version. Use React.use() to unwrap if available.
  // Fallback to using `params` directly when running in environments where it's already resolved.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const resolvedParams = (React as any).use ? (React as any).use(params) : params;
  const paramId = resolvedParams?.id ?? params.id;

  // Resolve department by id, slug, or name for robustness (some links may use name)
  const departmentById = DEPARTMENTS_DATA.find((d) => d.id === paramId);
  const paramAsName = decodeURIComponent(String(paramId)).replace(/[-_]/g, ' ').toLowerCase();
  const departmentByName = DEPARTMENTS_DATA.find((d) => d.name.toLowerCase() === paramAsName);
  const department = departmentById ?? departmentByName;

  // Determine departmentId to use for filtering fields
  const departmentId = department ? department.id : paramId;
  const fields = FIELDS_DATA.filter((f) => f.departmentId === departmentId);

  if (!department) {
    return <MainLayout>Department not found</MainLayout>;
  }

  return (
    <MainLayout>
      {/* Breadcrumb with Add New Fields button on the right */}
      <div className="flex  justify-between  text-[22px] -mb-4">
        <div className="flex  gap-2">
          <Link href="/department" className="text-gray-600 hover:text-black">
            Department
          </Link>
          <span className="text-gray-400">›</span>
          <span className="text-black font-semibold">{department.name}</span>
        </div>

        <div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 h-[50px] px-4 py-2.5 bg-[#F5F7F9] border border-dashed border-[#0000003D] rounded-[12px] hover:bg-gray-100 transition-colors"
          >
            <Plus size={18} />
            <span className="text-sm font-medium text-black">Add New Fields</span>
          </button>
        </div>
      </div>
      <p className="text-gray-600 w-[500px]">
        The department seeks a qualified lecturer to teach programming, data structures, and emerging technologies.
      </p>
     

      {/* Search */}
      <div className="mb-4 mt-6">
        <SearchInput placeholder="Search fields..." />
      </div>

      {/* Fields Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
        {fields.map((field) => (
          <FieldCard key={field.id} field={field} />
        ))}
      </div>

      {/* Add Field Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-2">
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
                className="text-black bg-gray-200 rounded-full size-8 w-8 h-8 flex items-center justify-center hover:bg-gray-100"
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
                onClick={() => { }}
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
