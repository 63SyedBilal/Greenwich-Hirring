'use client';

import { MainLayout } from '@/components/layout/MainLayout';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { JobResponsesTable } from '@/components/table/JobResponsesTable';
import { SearchInput } from '@/components/ui/SearchInput';
import { JOB_RESPONSES_DATA } from '@/data/mock';
import { ChevronDown } from 'lucide-react';

export default function JobResponsePage() {
  return (
    <MainLayout>
      <SectionHeader
        title="Jobs Responses"
        subtitle="The department seeks a qualified lecturer to teach programming, data structures, and emerging technologies."
      />

      {/* Search and Filter */}
      <div className="mb-4 flex gap-4 flex-wrap justify-between">
        <SearchInput placeholder="Search applicants..." />
        <div className="flex gap-1">
         

        <button className="px-2 py-2 border border-[#0000001F] rounded-[12px] text-sm font-medium text-[#00000099] hover:bg-gray-50 transition-colors">
          Sort
        </button>
        <button className="px-2 py-2 border border-[#0000001F] rounded-[12px] text-sm font-medium text-[#00000099] hover:bg-gray-50 transition-colors flex items-center gap-2">
          Subject
          <ChevronDown size={14} />
        </button>
        <button className="px-2 py-2 border border-[#0000001F] rounded-[12px] text-sm font-medium text-[#00000099] hover:bg-gray-50 transition-colors flex items-center gap-2">
          Department
          <ChevronDown size={14} />
        </button>
      
        </div>
      </div>

      {/* Job Responses Table */}
      <JobResponsesTable responses={JOB_RESPONSES_DATA} />
    </MainLayout>
  );
}
