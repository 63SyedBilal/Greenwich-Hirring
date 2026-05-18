'use client';

import { MainLayout } from '@/components/layout/MainLayout';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { UsersTable } from '@/components/table/UsersTable';
import { SearchInput } from '@/components/ui/SearchInput';
import { USERS_DATA } from '@/data/mock';
import { ChevronDown } from 'lucide-react';

export default function UsersPage() {
  return (
    <MainLayout>
      <SectionHeader
        title="Users"
        subtitle="Shows all users approved by the admin, along with their roles, departments, and Status"
      
      />


      <div className="mb-4 flex gap-4 flex justify-between">
        <SearchInput placeholder="Search users..." />
        <div className="flex gap-2">


        <button className="px-2 py-2 border border-[#0000001F] rounded-[12px] text-sm font-medium text-[#00000099] hover:bg-gray-50 transition-colors">
          Sort
        </button>
        <button className="px-2 py-2 border border-[#0000001F] rounded-[12px] text-sm font-medium text-[#00000099] hover:bg-gray-50 transition-colors flex items-center gap-2">
          Status
          <ChevronDown size={14} />
        </button>
        <button className="px-2 py-2 border border-[#0000001F] rounded-[12px] text-sm font-medium text-[#00000099] hover:bg-gray-50 transition-colors flex items-center gap-2">
          Department
          <ChevronDown size={14} />
        </button>
        <button className="px-2 py-2 border border-[#0000001F] rounded-[12px] text-sm font-medium text-[#00000099] hover:bg-gray-50 transition-colors flex items-center gap-2">
          User Role
          <ChevronDown size={14} />
        </button>
        </div>
      </div>

      <UsersTable users={USERS_DATA} />
    </MainLayout>
  );
}
