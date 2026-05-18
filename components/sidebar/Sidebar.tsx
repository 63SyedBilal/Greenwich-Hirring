'use client';

import { SIDEBAR_ITEMS } from '@/constants/navigation';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { useMemo } from 'react';

// Icons loaded from public files. Use a filename map for fast, deterministic loading.
const ICON_FILE_MAP: { [key: string]: string } = {
  dashboard: '/dashboard-icon.png',
  department: '/department-icon.png',
  jobs: '/post-job-icon.png',
  responses: '/job-response-icon.png',
  users: '/users-icon.png',
  settings: '/setting-Icon.png',
};

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="w-[290px] sticky top-0 h-screen bg-[#F5F7F9] flex flex-col justify-between"
      style={{ padding: '24px 14px' }}
    >
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-8 px-2">
          <img
            src="/greenwich-logo.png"
            alt="Greenwich University Logo"
            width={60}
            height={60}
            className="rounded-lg"
          />
          <div>
            <p className="text-lg font-bold">Greenwich</p>
            <p className="text-lg font-bold -mt-2">University</p>
          </div>
        </div>

        {/* Add Job Post Button */}
        <button className="w-[262px] h-[50px] border border-[#0000003D] rounded-[12px] flex items-center justify-center gap-2.5 text-gray-700 font-medium hover:bg-[#F5F7F9] transition-colors mb-6"
          style={{
            paddingTop: '10px',
            paddingRight: '18px',
            paddingBottom: '10px',
            paddingLeft: '18px',
            borderStyle: 'dashed',
          }}
        >
          <span className="text-xl">+</span>
          <span className="text-sm">Add Job Post</span>
        </button>

        {/* Navigation */}
        <nav className="flex flex-col gap-2">
          {SIDEBAR_ITEMS.map((item) => {
            const isActive =
              pathname === item.href || pathname === item.href + '/' || pathname.startsWith(item.href + '/');

            const src = ICON_FILE_MAP[item.icon] ?? `/icons/${item.icon}.png`;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`w-full h-[50px] rounded-[12px] px-3.5 py-3.5 flex items-center gap-3 transition-all ${
                  isActive ? 'bg-[#C21E1C1F]' : 'hover:bg-gray-100'
                }`}
              >
                <img
                  src={src}
                  alt={item.label}
                  width={22}
                  height={22}
                  className="flex-shrink-0"
                  loading="eager"
                />
                <span
                  className={`text-[14.5px] font-medium ${
                    isActive ? 'text-red-700' : 'text-black'
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3 px-2 pb-4 border-gray-200">
          <div className="w-8 h-8 bg-red-800 rounded-full"></div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-black truncate">
              Romail Ahmed
            </p>
            <p className="text-xs text-gray-500 truncate">romail@gremmail</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
