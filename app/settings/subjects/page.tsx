'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MainLayout } from '@/components/layout/MainLayout';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { Search, Trash2, Check } from 'lucide-react';

interface Subject {
  id: string;
  name: string;
  description: string;
}

const mockSubjects: Subject[] = [
  {
    id: '1',
    name: 'Programming Fundamentals',
    description:
      'Introduction to programming concepts, variables, loops, and basic problem-solving techniques.',
  },
  {
    id: '2',
    name: 'Database Management Systems',
    description:
      'Fundamentals of relational databases, SQL queries, and data modeling.',
  },
  {
    id: '3',
    name: 'Data Structures and Algorithms',
    description:
      'Understanding common data structures like arrays, linked lists, and algorithms for sorting and searching.',
  },
  {
    id: '4',
    name: 'User Experience Design',
    description:
      'Principles of user-centered design, usability testing, and prototyping.',
  },
  {
    id: '5',
    name: 'Web Development Basics',
    description:
      'An overview of HTML, CSS, and JavaScript for building responsive websites.',
  },
  {
    id: '6',
    name: 'Mobile App Development',
    description:
      'Introduction to creating applications for iOS and Android platforms using popular frameworks.',
  },
];

export default function SettingsSubjectsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubjects, setSelectedSubjects] = useState<Set<string>>(
    new Set(['1', '2', '3', '4'])
  );
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleToggleSubject = (id: string) => {
    const newSelected = new Set(selectedSubjects);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedSubjects(newSelected);
  };

  const handleDelete = (id: string) => {
    setDeletingId(null);
    // Handle delete logic
  };

  const filteredSubjects = mockSubjects.filter((subject) =>
    subject.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <MainLayout>
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-8">
        <Link href="/settings" className="text-gray-600 hover:text-black flex items-center gap-1">
          <span>Settings</span>
        </Link>
        <span className="text-gray-400">›</span>
        <span className="text-black font-medium">Subjects</span>
      </div>

      <div className="flex items-start justify-between mb-8">
        <SectionHeader
          title="Subjects"
          subtitle="The department seeks a qualified lecturer to teach programming, data structures, and emerging technologies."
        />
        <button className="h-[44px] px-6 bg-gray-600 hover:bg-gray-700 rounded-[12px] text-white font-medium flex items-center gap-2 transition-colors">
          <Check size={20} />
          Select Subject
        </button>
      </div>

      {/* Search */}
      <div className="mb-8 relative">
        <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Search Subjects"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-[#0000003D] rounded-[12px] focus:outline-none focus:ring-2 focus:ring-[#7F0200]"
        />
      </div>

      {/* Subjects List */}
      <div className="space-y-4">
        {filteredSubjects.map((subject) => (
          <div
            key={subject.id}
            className="bg-white border border-[#0000003D] rounded-[12px] p-6 flex items-center justify-between hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-4 flex-1">
              <input
                type="checkbox"
                checked={selectedSubjects.has(subject.id)}
                onChange={() => handleToggleSubject(subject.id)}
                className="w-5 h-5 rounded cursor-pointer accent-[#7F0200]"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-black mb-1">{subject.name}</h3>
                <p className="text-sm text-gray-600">{subject.description}</p>
              </div>
            </div>

            <button
              onClick={() => setDeletingId(subject.id)}
              className="w-10 h-10 rounded-full border border-[#0000003D] flex items-center justify-center hover:bg-red-50 transition-colors ml-4"
            >
              <Trash2 size={18} className="text-gray-600 hover:text-red-600" />
            </button>
          </div>
        ))}
      </div>
    </MainLayout>
  );
}
