'use client';

import { Search } from 'lucide-react';
import { InputHTMLAttributes } from 'react';

interface SearchInputProps extends InputHTMLAttributes<HTMLInputElement> {
  placeholder?: string;
}

export function SearchInput({ placeholder = 'Search', ...props }: SearchInputProps) {
  return (
    <div className="relative flex-1 max-w-md">
      <Search
        size={18}
        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
      />
      <input
        type="text"
        placeholder={placeholder}
        className="w-full pl-10 pr-4 py-3 border border-[#0000003D] rounded-[12px] text-sm focus:outline-none focus:ring-2 focus:ring-[#7F0200] focus:ring-opacity-20"
        {...props}
      />
    </div>
  );
}
