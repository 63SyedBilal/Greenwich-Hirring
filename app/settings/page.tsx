'use client';

import Link from 'next/link';
import { MainLayout } from '@/components/layout/MainLayout';
import { ChevronRight, LogOut } from 'lucide-react';

export default function SettingsPage() {
  return (
    <MainLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-black mb-2">Settings</h1>
        <p className="text-gray-600">Customize your profile, notifications, and other.</p>
      </div>

    <div className="w-full space-y-6">
  <Link href="/settings/posted-jobs" className="block">
    <div className="bg-white border border-[#0000001F] rounded-[12px] p-6 cursor-pointer hover:shadow-md transition-shadow flex items-center justify-between">
      <span className="text-lg font-medium text-black">Posted Job</span>
      <ChevronRight size={24} className="text-gray-400" />
    </div>
  </Link>

  <Link href="/settings/subjects" className="block">
    <div className="bg-white border border-[#0000001F] rounded-[12px] p-6 cursor-pointer hover:shadow-md transition-shadow flex items-center justify-between">
      <span className="text-lg font-medium text-black">Subjects</span>
      <ChevronRight size={24} className="text-gray-400" />
    </div>
  </Link>

  <button className="w-full bg-[#C21E1C] hover:bg-[#A01916] rounded-[12px] p-3 text-white font-semibold flex items-center justify-between transition-colors">
    <span className="text-lg">Log Out</span>
    <LogOut size={24} />
  </button>
</div>
    </MainLayout>
  );
}
