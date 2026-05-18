'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MainLayout } from '@/components/layout/MainLayout';
import { SearchInput } from '@/components/ui/SearchInput';
import { Trash2, Check, X, AlertTriangle } from 'lucide-react';
import { ChevronDown, Lock } from 'lucide-react';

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
  const [subjects, setSubjects] = useState<Subject[]>(mockSubjects);
  const [selectedSubjects, setSelectedSubjects] = useState<Set<string>>(
    new Set(['1', '2', '3', '4'])
  );
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [pendingDeleteIds, setPendingDeleteIds] = useState<string[]>([]);

  const handleToggleSubject = (id: string) => {
    const newSelected = new Set(selectedSubjects);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedSubjects(newSelected);
  };

  const handleTrashClick = (id: string) => {
    const selectedIds = selectedSubjects.size > 0 ? Array.from(selectedSubjects) : [id];
    setPendingDeleteIds(selectedIds);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    setSubjects((prev) => prev.filter((subject) => !pendingDeleteIds.includes(subject.id)));
    setSelectedSubjects((prev) => {
      const next = new Set(prev);
      pendingDeleteIds.forEach((id) => next.delete(id));
      return next;
    });
    setPendingDeleteIds([]);
    setShowDeleteModal(false);
  };

  const cancelDelete = () => {
    setPendingDeleteIds([]);
    setShowDeleteModal(false);
  };

  const filteredSubjects = subjects.filter((subject) =>
    subject.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <MainLayout>
      {/* Breadcrumb */}
      <div className="flex  justify-between gap-2 ">
        <div className="flex  gap-2">
          <Link href="/settings" className="text-gray-600 hover:text-black flex  gap-1 text-[20px]">
            <span>Settings</span>
          </Link>
          <span className="text-gray-400 text-[20px]">›</span>
          <span className="text-black font-[600] text-[20px]">Subjects</span>
        </div>

        <button className="h-[44px] px-6 border border-[#0000003D] rounded-[12px] text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
          <Check size={20} />
          Select Subject
        </button>
      </div>
      <p className="text-sm text-gray-600 mb-4 w-[410px]">
       The department seeks a qualified lecturer to teach programming, data structures, and emerging technologies.
      </p>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <SearchInput
          placeholder="Search Subjects"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
       <div className="flex flex-wrap gap-3">
          
          <button className="px-4 py-2 border border-[#0000003D] rounded-[12px] text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
            Select Field
            <ChevronDown size={14} />
          </button>
          <button className="px-4 py-2 border border-[#0000003D] rounded-[12px] text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
            Department
            <ChevronDown size={14} />
          </button>
        </div>
      </div>

      {/* Subjects List */}
      <div className="space-y-4 pl-6">
        {filteredSubjects.map((subject) => (
          <div key={subject.id} className="relative overflow-visible">
            <label className="absolute -left-6 top-1/2 flex items-center transform -translate-y-1/2">
              <input
                type="checkbox"
                checked={selectedSubjects.has(subject.id)}
                onChange={() => handleToggleSubject(subject.id)}
                className="w-5 h-5 rounded cursor-pointer accent-[#7F0200]"
              />
            </label>
            <div className="bg-white border border-[#0000003D] rounded-[12px] p-3 flex items-center justify-between hover:shadow-md transition-shadow ml-2">
              <div className="flex-1">
                <h3 className="font-semibold text-black mb-1">{subject.name}</h3>
                <p className="text-sm text-gray-500">{subject.description}</p>
              </div>

              <button
                onClick={() => handleTrashClick(subject.id)}
                className="w-10 h-10 rounded-full border border-[#0000003D] flex items-center justify-center hover:bg-red-50 transition-colors ml-4"
              >
                <Trash2 size={18} className="text-gray-600 hover:text-red-600" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="relative w-full max-w-xl rounded-[20px] bg-white p-6 shadow-2xl">
            <button
              onClick={cancelDelete}
              className="absolute right-4 top-4 rounded-full p-2 text-gray-500 hover:bg-gray-100"
            >
              <X size={20} />
            </button>
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#FFF1F0] text-[#C21E1C]">
                <AlertTriangle size={28} />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-black">Are you sure!</h2>
                <p className="mt-2 text-sm text-gray-600">
                  Delete {pendingDeleteIds.length} selected subject{pendingDeleteIds.length > 1 ? 's' : ''}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3 max-h-72 overflow-y-auto">
              {subjects
                .filter((subject) => pendingDeleteIds.includes(subject.id))
                .map((subject) => (
                  <div
                    key={subject.id}
                    className="flex items-center gap-4 rounded-[12px] border border-[#0000003D] bg-[#F8F8F8] px-4 py-3"
                  >
                    <input type="checkbox" checked readOnly className="h-5 w-5 accent-[#7F0200]" />
                    <div>
                      <p className="font-medium text-black">{subject.name}</p>
                      <p className="text-sm text-gray-500">{subject.description}</p>
                    </div>
                  </div>
                ))}
            </div>

            <button
              onClick={confirmDelete}
              className="mt-6 w-full rounded-[12px] bg-black px-6 py-4 text-white transition-colors hover:bg-[#111111]"
            >
              Yes Delete Now
            </button>
          </div>
        </div>
      )}
    </MainLayout>
  );
}
