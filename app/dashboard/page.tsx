'use client';

import { MainLayout } from '@/components/layout/MainLayout';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { StatsCard } from '@/components/cards/StatsCard';
import { JobCard } from '@/components/cards/JobCard';
import { UsersTable } from '@/components/table/UsersTable';
import { SearchInput } from '@/components/ui/SearchInput';
import { STATS_DATA, JOBS_DATA, USERS_DATA } from '@/data/mock';
import { Plus } from 'lucide-react';

export default function DashboardPage() {
  return (
    <MainLayout>
      {/* Overview Section */}
      <div className="mb-4">
        <h2 className="text-xl font-bold text-black mb-4">Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
          {STATS_DATA.map((stat) => (
            <StatsCard key={stat.title} data={stat} />
          ))}
        </div>
      </div>

      {/* Recent Jobs Section */}
      <div className="mb-4">
        <div className="flex items-center  mb-4 gap-2">
          <h2 className="text-xl font-bold text-black">Recent Jobs</h2>
          <button className="px-2 py-1 text-[14px] border border-[#0000001F] rounded-[12px] font-medium text-gray-700 hover:text-gray-900">
            See Detail
          </button>
        </div>
        <div className="mb-4 flex gap-4 justify-between">
          <SearchInput placeholder="Search jobs..." />
          <button className="px-4 py-1 border border-[#0000001F] rounded-[12px] text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
            Filter
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
          {JOBS_DATA.slice(0, 3).map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </div>

      {/* Users Section */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <h2 className="text-xl font-bold text-black ">Users</h2>
          <button className="px-2 py-1 text-sm border border-[#0000001F] rounded-[12px] font-medium text-gray-700 hover:text-gray-900">
            See Detail
          </button>
        </div>
        <div className="mb-4 flex gap-4 justify-between">
          <SearchInput placeholder="Search users..." />
          <button className="px-4 py-1 border border-[#0000001F] rounded-[12px] text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
            Filter
          </button>
        </div>
        <UsersTable users={USERS_DATA} />
      </div>
    </MainLayout>
  );
}
