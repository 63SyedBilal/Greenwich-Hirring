'use client';

import { SIDEBAR_ITEMS } from '@/constants/navigation';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Building2,
  Briefcase,
  MessageSquare,
  Users,
  Settings,
  LogOut,
} from 'lucide-react';
import Image from 'next/image';

const ICON_MAP: { [key: string]: any } = {
  dashboard: Home,
  department: Building2,
  jobs: Briefcase,
  responses: MessageSquare,
  users: Users,
  settings: Settings,
};

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="w-[290px] h-screen bg-[#F5F7F9]  flex flex-col justify-between"
      style={{ padding: '24px 14px' }}
    >
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-8 px-2">
          <div className="w-10 h-10 bg-red-800 rounded-lg flex items-center justify-center text-white font-bold text-lg">
            GU
          </div>
          <div>
            <p className="text-sm font-bold text-black">Greenwich</p>
            <p className="text-xs text-gray-600">University</p>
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
            const Icon = ICON_MAP[item.icon];
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`w-full h-[50px] rounded-[12px] px-3.5 py-3.5 flex items-center gap-3 transition-all ${
                  isActive
                    ? 'bg-[#C21E1C1F]'
                    : 'hover:bg-gray-100'
                }`}
              >
                <Icon size={20} className="text-gray-700 flex-shrink-0" />
                <span
                  className={`text-sm font-medium ${
                    isActive ? 'text-red-700' : 'text-gray-700'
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
        <div className="flex items-center gap-3 px-2 pb-4 border-t border-gray-200">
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
