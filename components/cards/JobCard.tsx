'use client';

import { ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { Job } from '@/types';
import { ArrowUpRight } from 'lucide-react';

interface JobCardProps {
  job: Job;
  onSeeDetail?: (job: Job) => void;
  actionLabel?: string;
  actionIcon?: ReactNode;
  onAction?: () => void;
  disabled?: boolean;
}

export function JobCard({
  job,
  onSeeDetail,
  actionLabel,
  actionIcon,
  onAction,
  disabled,
}: JobCardProps) {
  const router = useRouter();

  const handleAction = () => {
    if (disabled) return;
    if (onAction) {
      onAction();
      return;
    }
    onSeeDetail?.(job);
    router.push(`/posted-jobs/${job.id}`);
  };

  const buttonLabel = actionLabel ?? 'See Detail';
  const showDefaultIcon = !actionLabel;

  return (
    <div className={`w-full max-w-[407px] min-w-0 bg-white border border-[#0000003D] rounded-[12px] p-3 gap-2 flex flex-col transition-shadow relative ${disabled ? 'opacity-50 pointer-events-none' : 'hover:shadow-md'}`}>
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
      <div className="flex-1 pr-12 min-w-0 border-b border-gray-300 pb-2">
        <h3 className="font-[700] text-black break-words text-[22px]">{job.title}</h3>
        <div className="flex gap-4 mt-1">
          <div>
            <p className="text-xs text-gray-300 mb-1">Department</p>
            <p className="text-xs text-gray-300">Field</p>
          </div>
          <p className="border-l border-gray-300"></p>
          <div>
            <p className="text-xs text-black-600 mb-1">{job.department}</p>
            <p className="text-xs text-black-600">{job.field}</p>
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="text-[16px] text-gray-500 line-clamp-3">{job.description}</p>

      {/* Action Button */}
      <button
        onClick={handleAction}
        disabled={disabled}
        className={`mt-auto w-full h-14 border border-[#0000003D] rounded-[12px] px-4 py-3 flex items-center justify-between transition-colors font-medium ${disabled ? 'text-gray-400 bg-gray-50 border-gray-200 cursor-not-allowed' : 'text-black hover:bg-gray-50'}`}
      >
        <span className="text-[18px] font-[500]">{buttonLabel}</span>
        {(actionIcon || showDefaultIcon) && (
          <span className="flex items-center justify-center">
            {actionIcon ?? <ArrowUpRight size={18} className="text-gray-400" />}
          </span>
        )}
      </button>
    </div>
  );
}
