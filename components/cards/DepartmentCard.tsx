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
    <div className="w-full w-[404px]  border border-[#0000003D] rounded-[12px] p-3 gap-2 flex flex-col hover:shadow-md transition-shadow">
      <div className="pb-3 border-b border-[#0000001F] justify-between flex">
        {/* Header with title */}
        <div className="pr-16 min-w-0">
          <h3 className="font-[700] text-[22px] text-black break-words">
            {department.name}
          </h3>
        </div>

        {/* Badge with initials - Top Right */}
        <div
          className="w-[49px] h-[49px] rounded-[12px] flex items-center justify-center  top-0 right-0 "
          style={{ backgroundColor: '#C21E1C0F' }}
        >
          <span
            className="font-bold text-[22px] leading-[22px]"
            style={{ color: '#7F0200' }}
          >
            {department.name.charAt(0)}
          </span>
        </div>
      </div>

      {/* Description */}
      <p className="text-[16px] text-gray-500 line-clamp-3 mt-2 mb-2">
        {department.description}
      </p>

      {/* See Detail Button */}
      <Link href={`/department/${department.id}`} className="mt-auto w-full">
        <div
          onClick={() => onSeeDetail?.(department)}
          className="w-full h-14 border border-[#0000003D] rounded-[12px] px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer"
        >
          <span className="text-[16px] font-[500] text-black">See Detail</span>
          <ArrowUpRight size={16} className="text-gray-400" />
        </div>
      </Link>
    </div>
  );
}
