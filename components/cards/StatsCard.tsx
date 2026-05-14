'use client';

import { StatsCardData } from '@/types';

interface StatsCardProps {
  data: StatsCardData;
}

export function StatsCard({ data }: StatsCardProps) {
  return (
    <div className="border border-[#0000001F] rounded-[12px] p-4 flex flex-col gap-2">
      <p className="text-[26px] font-[500] text-[#7F0200] ">{data.title}</p>
      <p className="text-[16px] text-black font-[500]">{data.subtitle}</p>
      <h3 className="text-2xl font-bold text-black">{data.count}</h3>
    </div>
  );
}
