'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MainLayout } from '@/components/layout/MainLayout';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { JOBS_DATA } from '@/data/mock';
import { Search, Filter, Lock } from 'lucide-react';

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
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-8">
        <Link href="/settings" className="text-gray-600 hover:text-black flex items-center gap-1">
          <span>Settings</span>
        </Link>
        <span className="text-gray-400">›</span>
        <span className="text-black font-medium">Posted Jobs</span>
      </div>

      <SectionHeader
        title="Posted Jobs"
        subtitle="The department seeks a qualified lecturer to teach programming, data structures, and emerging technologies."
      />

      {/* Search and Filters */}
      <div className="mb-8 flex gap-4 items-center">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-[#0000003D] rounded-[12px] focus:outline-none focus:ring-2 focus:ring-[#7F0200]"
          />
        </div>
        <button className="h-[44px] px-4 border border-[#0000003D] rounded-[12px] flex items-center gap-2 hover:bg-gray-50">
          <Filter size={20} />
          <span className="text-sm font-medium">Sort</span>
        </button>
        <select className="h-[44px] px-4 border border-[#0000003D] rounded-[12px] text-sm focus:outline-none focus:ring-2 focus:ring-[#7F0200]">
          <option>Select Field</option>
        </select>
        <select className="h-[44px] px-4 border border-[#0000003D] rounded-[12px] text-sm focus:outline-none focus:ring-2 focus:ring-[#7F0200]">
          <option>Department</option>
        </select>
      </div>

      {/* Job Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredJobs.map((job) => {
          const isClosed = closedJobs[job.id];
          return (
            <div
              key={job.id}
              className={`w-full bg-white border border-[#0000003D] rounded-[12px] p-3 gap-2.5 flex flex-col transition-all ${
                isClosed ? 'opacity-50 pointer-events-none' : 'hover:shadow-md'
              }`}
            >
              {/* Header with title and badge */}
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className={`font-semibold text-base ${isClosed ? 'text-gray-400' : 'text-black'}`}>
                    {job.title}
                  </h3>
                  <p className="text-xs text-gray-600 mt-1">Department</p>
                  <p className={`text-xs font-medium ${isClosed ? 'text-gray-400' : 'text-black'}`}>
                    {job.department}
                  </p>
                  <p className="text-xs text-gray-600 mt-1">Field</p>
                  <p className={`text-xs font-medium ${isClosed ? 'text-gray-400' : 'text-black'}`}>
                    {job.field}
                  </p>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      isClosed ? 'bg-gray-300' : 'bg-[#F5E5E5]'
                    }`}
                  >
                    <span
                      className={`text-sm font-bold ${
                        isClosed ? 'text-gray-500' : 'text-[#7F0200]'
                      }`}
                    >
                      {job.initials}
                    </span>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                      isClosed ? 'bg-gray-400' : 'bg-[#7F0200]'
                    }`}
                  >
                    {job.count}
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className={`text-xs line-clamp-2 ${isClosed ? 'text-gray-400' : 'text-gray-600'}`}>
                {job.description}
              </p>

              {/* Mark as Closed / Closed Button */}
              {isClosed ? (
                <div className="w-full h-14 border border-[#0000003D] rounded-[12px] px-4 py-3 flex items-center justify-center text-gray-400 font-medium">
                  <Lock size={16} className="mr-2" />
                  Closed
                </div>
              ) : (
                <button
                  onClick={() => handleMarkClosed(job.id)}
                  className="w-full h-14 border border-[#0000003D] rounded-[12px] px-4 py-3 flex items-center justify-center hover:bg-gray-50 transition-colors font-medium text-black"
                >
                  Mark a s Closed
                </button>
              )}
            </div>
          );
        })}
      </div>
    </MainLayout>
  );
}
