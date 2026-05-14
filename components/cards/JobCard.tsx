'use client';

import { Job } from '@/types';
import { ArrowUpRight } from 'lucide-react';

interface JobCardProps {
  job: Job;
  onSeeDetail?: (job: Job) => void;
}

export function JobCard({ job, onSeeDetail }: JobCardProps) {
  return (
    <div className="w-[354px] bg-white border border-[#0000003D] rounded-[12px] p-3 gap-2.5 flex flex-col hover:shadow-md transition-shadow relative">
      {/* Badge with initials - Top Right */}
      <div
        className="w-[49px] h-[49px] rounded-[12px] flex items-center justify-center absolute top-3 right-3"
        style={{ backgroundColor: '#C21E1C0F' }}
      >
        <span
          className="font-bold text-[22px] leading-[22px]"
          style={{ color: '#7F0200' }}
        >
          {job.initials}
        </span>
      </div>

      {/* Header with title */}
      <div className="flex-1 pr-12">
        <h3 className="font-semibold text-base text-black">{job.title}</h3>
        <p className="text-xs text-gray-600 mt-1">Department</p>
        <p className="text-xs text-black font-medium">{job.department}</p>
        <p className="text-xs text-gray-600 mt-1">Field</p>
        <p className="text-xs text-black font-medium">{job.field}</p>
      </div>

      {/* Description */}
      <p className="text-xs text-gray-600 line-clamp-2">{job.description}</p>

      {/* See Detail Button */}
      <button
        onClick={() => onSeeDetail?.(job)}
        className="w-full border border-[#0000003D] rounded-[12px] px-4 py-2 flex items-center justify-between hover:bg-gray-50 transition-colors"
      >
        <span className="text-sm font-medium text-black">See Detail</span>
        <ArrowUpRight size={16} className="text-gray-400" />
      </button>
    </div>
  );
}
