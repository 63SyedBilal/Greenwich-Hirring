'use client';

import { MainLayout } from '@/components/layout/MainLayout';
import { SectionHeader } from '@/components/layout/SectionHeader';

export default function JobResponsePage() {
  return (
    <MainLayout>
      <SectionHeader
        title="Job Response"
        subtitle="View and manage job applications and responses"
      />

      <div className="bg-white border border-[#0000003D] rounded-[12px] p-8 text-center">
        <p className="text-gray-600">Job responses will appear here</p>
      </div>
    </MainLayout>
  );
}
