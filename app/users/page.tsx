'use client';

import { MainLayout } from '@/components/layout/MainLayout';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { UsersTable } from '@/components/table/UsersTable';
import { SearchInput } from '@/components/ui/SearchInput';
import { USERS_DATA } from '@/data/mock';

export default function UsersPage() {
  return (
    <MainLayout>
      <SectionHeader
        title="Users"
        actionButton={{
          label: 'See Detail',
          onClick: () => {},
        }}
      />

      <div className="mb-4 flex gap-4">
        <SearchInput placeholder="Search users..." />
        <button className="px-4 py-3 border border-[#0000003D] rounded-[12px] text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
          Filter
        </button>
      </div>

      <UsersTable users={USERS_DATA} />
    </MainLayout>
  );
}
