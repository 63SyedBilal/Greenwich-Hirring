'use client';

import Link from 'next/link';
import { Department } from '@/types';
import { ArrowUpRight } from 'lucide-react';

interface DepartmentCardProps {
  department: Department;
  onSeeDetail?: (dept: Department) => void;
}

export function DepartmentCard({
  department,
  onSeeDetail,
}: DepartmentCardProps) {
  return (
    <div className="w-[354px] bg-white border border-[#0000003D] rounded-[12px] p-3 gap-2.5 flex flex-col hover:shadow-md transition-shadow">
      {/* Header with title and badge */}
      <div className="flex justify-between items-start">
        <h3 className="font-semibold text-base text-black flex-1">
          {department.name}
        </h3>
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold text-white"
          style={{ backgroundColor: 'var(--primary-color)' }}
        >
          {department.count}
        </div>
      </div>

      {/* Description */}
      <p className="text-xs text-gray-600 line-clamp-3">
        {department.description}
      </p>

      {/* See Detail Button */}
      <Link href={`/department/${department.id}`}>
        <button
          onClick={() => onSeeDetail?.(department)}
          className="w-full h-14 border border-[#0000003D] rounded-[12px] px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
        >
          <span className="text-sm font-medium text-black">See Detail</span>
          <ArrowUpRight size={16} className="text-gray-400" />
        </button>
      </Link>
    </div>
  );
}
