'use client';

import { User } from '@/types';
import { MoreVertical } from 'lucide-react';

interface UsersTableProps {
  users: User[];
}

export function UsersTable({ users }: UsersTableProps) {
  return (
    <div className="w-full bg-white border border-[#0000001F] rounded-[12px] overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="bg-[#0000000A]">
            <th className="px-6 py-4 text-left text-xs font-semibold text-[#00000099]">
              S.no
            </th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-[#00000099]">
              User Name
            </th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-[#00000099]">
              Department
            </th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-[#00000099]">
              User Role
            </th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-[#00000099]">
              User ID
            </th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-[#00000099]">
              Status
            </th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-[#00000099]">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr
              key={user.id}
              className="hover:bg-gray-50 transition-colors"
            >
              <td className="px-6 py-2 text-sm text-black">
                {String(user.id).padStart(2, '0')}
              </td>
              <td className="px-6 py-2 text-sm font-medium text-black">
                {user.name}
              </td>
              <td className="px-6 py-2 text-sm text-black">
                {user.department}
              </td>
              <td className="px-6 py-2 text-sm text-black">{user.role}</td>
              <td className="px-6 py-2 text-sm text-black">{user.userId}</td>
              <td className="px-6 py-2">
                <span className="inline-flex px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                  {user.status}
                </span>
              </td>
              <td className="px-6 py-2 text-center">
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <MoreVertical size={16} className="text-gray-400" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
