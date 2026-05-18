'use client';

import { JobResponse } from '@/types';
import { Mail, Phone, MapPin, Download } from 'lucide-react';

import Image from 'next/image';

interface JobResponsesTableProps {
    responses: JobResponse[];
}

export function JobResponsesTable({ responses }: JobResponsesTableProps) {
    return (
        <div className="w-full bg-white border border-[#0000001F] rounded-[12px] overflow-hidden">
            <table className="w-full">
                <thead>
                    <tr className="bg-[#0000000A]">
                        <th className="px-6 py-4 text-left text-[14px] font-semibold text-[#00000099]">
                            S.no
                        </th>
                        <th className="px-6 py-4 text-left text-[14px] font-semibold text-[#00000099]">
                            Applicant Name
                        </th>
                        <th className="px-6 py-4 text-left text-[14px] font-semibold text-[#00000099]">
                            Applied for
                        </th>
                        <th className="px-6 py-4 text-left text-[14px] font-semibold text-[#00000099]">
                            Vacant
                        </th>
                        <th className="px-6 py-4 text-left text-[14px] font-semibold text-[#00000099]">
                            Department
                        </th>
                        <th className="px-6 py-4 text-left text-[14px] font-semibold text-[#00000099]">
                            Contact
                        </th>
                        <th className="px-6 py-4 text-left text-[14px] font-semibold text-[#00000099]">
                            Action
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {responses.map((response) => (
                        <tr
                            key={response.id}
                            className="border-t border-[#0000001F] hover:bg-gray-50 transition-colors"
                        >
                            <td className="px-6 py-4 text-sm text-black font-medium">
                                {response.id}
                            </td>
                            <td className="px-6 py-4 text-sm">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
                                        <Image
                                            src={response.applicantImage}
                                            alt={response.applicantName}
                                            width={40}
                                            height={40}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <span className="font-medium text-black">{response.applicantName}</span>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-sm text-black">
                                {response.appliedFor}
                            </td>
                            <td className="px-6 py-4 text-sm text-black">
                                {response.vacant}
                            </td>
                            <td className="px-6 py-4 text-sm text-black">
                                {response.department}
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center">
                                    <button
                                        title="Message"
                                        className="p-2 border border-[#0000001F] hover:bg-gray-100 rounded-full transition-colors bg-white z-[1]"
                                    >
                                        <Mail size={16} className="text-gray-600 " />
                                    </button>
                                    <button
                                        title="Phone"
                                        className="p-2 border border-[#0000001F] hover:bg-gray-100 rounded-full transition-colors bg-white -ml-2 z-[2]"
                                    >
                                        <Phone size={16} className="text-gray-600 " />
                                    </button>
                                    <button
                                        title="Location"
                                        className="p-2 border border-[#0000001F] hover:bg-gray-100 rounded-full transition-colors bg-white -ml-2 z-[3]"
                                    >
                                        <MapPin size={16} className="text-gray-600 " />
                                    </button>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <button
                                    className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium transition-colors text-green-600 hover:opacity-80"
                                    style={{
                                        backgroundColor: '#2196531F',
                                    }}
                                >
                                    <Download size={14} />
                                    <span>Download CV</span>
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
