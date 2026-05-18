'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MainLayout } from '@/components/layout/MainLayout';
import { SearchInput } from '@/components/ui/SearchInput';
import { JOBS_DATA } from '@/data/mock';
import { ChevronDown, Lock } from 'lucide-react';
import { JobCard } from '@/components/cards/JobCard';

interface ClosedJob {
  [key: string]: boolean;
}

export default function SettingsPostedJobsPage() {
  const [closedJobs, setClosedJobs] = useState<ClosedJob>({});
  const [searchQuery, setSearchQuery] = useState('');

  const handleMarkClosed = (jobId: string) => {
    setClosedJobs((prev) => ({
      ...prev,
      [jobId]: !prev[jobId],
    }));
  };

  const filteredJobs = JOBS_DATA.filter((job) =>
    job.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <MainLayout>
      <div className="flex items-center gap-2 mb-2">
        <Link href="/settings" className="text-gray-600 hover:text-black flex items-center gap-1 text-[20px]">
          <span>Settings</span>
        </Link>
        <span className="text-gray-400 text-[20px]">›</span>
        <span className="text-black font-medium text-[20px]">Post Job</span>
      </div>
      <p className="max-w-2xl text-sm text-gray-600 mb-4 w-[410px]">
        The department seeks a qualified lecturer to teach programming, data structures, and emerging technologies.
      </p>

      <div className="mb-4 flex gap-4 flex-wrap justify-between">
        <SearchInput
          placeholder="Search jobs..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <div className="flex flex-wrap gap-3">
          <button className="px-4 py-2 border border-[#0000003D] rounded-[12px] text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
            Sort
          </button>
          <button className="px-4 py-2 border border-[#0000003D] rounded-[12px] text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
            Select Field
            <ChevronDown size={14} />
          </button>
          <button className="px-4 py-2 border border-[#0000003D] rounded-[12px] text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
            Department
            <ChevronDown size={14} />
          </button>
        </div>
      </div>

      {/* Job Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredJobs.map((job) => {
          const isClosed = closedJobs[job.id];
          return (
            <JobCard
              key={job.id}
              job={job}
              actionLabel={isClosed ? 'Closed' : 'Mark as Closed'}
              actionIcon={isClosed ? <Lock size={18} /> : undefined}
              onAction={isClosed ? undefined : () => handleMarkClosed(job.id)}
              disabled={isClosed}
            />
          );
        })}
      </div>
    </MainLayout>
  );
}
