'use client';

import { useParams, useRouter } from 'next/navigation';
import { MainLayout } from '@/components/layout/MainLayout';
import { JOBS_DATA } from '@/data/mock';
import { ChevronRight, Edit2 } from 'lucide-react';

export default function JobDetailPage() {
  const params = useParams();
  const router = useRouter();
  const jobId = params.id as string;

  const job = JOBS_DATA.find(j => j.id === jobId);

  if (!job) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center py-12">
          <p className="text-gray-600">Job not found</p>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      {/* Header Section */}
      <div className="mb-5 pb-6 border-b border-gray-200">
        <div className="flex justify-between items-center gap-5">
          <div className="flex items-center gap-1 ">
            <button onClick={() => router.push('/posted-jobs')} className="text-gray-600 hover:text-black transition-colors text-medium">
              Posted Job
            </button>
            <ChevronRight size={16} className="text-gray-400" />
            <h1 className="text-[22px] font-bold text-black">{job.title}</h1>
          </div>
          <button className="flex items-center gap-2 h-[50px] px-4 py-2.5 bg-[#F5F7F9] border border-dashed border-[#0000003D] rounded-[12px] hover:bg-gray-100 transition-colors whitespace-nowrap">
            <Edit2 size={16} />
            <span className="text-sm font-medium text-black">Edit Posted Job</span>
          </button>
        </div>

        <p className="text-[14px] text-gray-600 leading-relaxed mt-1 w-[420px]">{job.description}</p>
      </div>

      {/* Main Content - Two Columns wrapped in a single scrollable area */}
      <div className="h-[calc(100vh-180px)] overflow-y-auto">
        <div className="grid grid-cols-2 gap-6 px-0">
          {/* Left Column - About Job Post, Required Things, Hiring Mode */}
          <div className="pr-6">
            <div className="space-y-8">
              {/* About Job Post */}
              <section>
                <h2 className="text-lg font-bold text-black mb-4">About Job Post</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-40 text-sm text-gray-500">Job Name</div>
                    <div className="text-sm font-medium text-black">{job.title}</div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-40 text-sm text-gray-500">Description</div>
                    <div className="text-sm font-medium text-black">{job.description}</div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-40 text-sm text-gray-500">Job Type</div>
                    <div className="text-sm font-medium text-black">{job.jobType || 'N/A'}</div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-40 text-sm text-gray-500">Location</div>
                    <div className="text-sm font-medium text-black">{job.location || 'N/A'}</div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-40 text-sm text-gray-500">Department</div>
                    <div className="text-sm font-medium text-black">{job.department}</div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-40 text-sm text-gray-500">Field of Study</div>
                    <div className="text-sm font-medium text-black">{job.field}</div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-40 text-sm text-gray-500">Subject to Teach</div>
                    <div className="text-sm font-medium text-black">{job.subjectToTeach || 'N/A'}</div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-40 text-sm text-gray-500">Budget</div>
                    <div className="text-sm font-medium text-black">{job.budget || 'N/A'}</div>
                  </div>
                </div>
              </section>

              {/* Required Things */}
              <section>
                <h2 className="text-lg font-bold text-black mb-4">Required Things</h2>
                <div className="space-y-4">
                  {job.qualifications && job.qualifications.length > 0 ? (
                    job.qualifications.map((qual, idx) => (
                      <div key={idx} className="flex items-start gap-4">
                        <div className="w-40 text-sm text-gray-500">{idx === 0 ? 'Education' : idx === 1 ? 'DAE' : 'Documents'}</div>
                        <div className="text-sm font-medium text-black">{qual}</div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500">No qualifications specified</p>
                  )}
                </div>
              </section>

              {/* Hiring Mode */}
              <section>
                <h2 className="text-lg font-bold text-black mb-4">Hiring Mode</h2>
                <button className="px-4 py-2 bg-black text-white rounded-[8px] text-sm font-medium hover:bg-gray-900 transition-colors">
                  {job.hiringMode || 'Normal'}
                </button>
              </section>
            </div>
          </div>

          {/* Right Column - Job Description, Description, Skills Required */}
          <div>
            <div className="space-y-8 pr-6">
              {/* Job Description */}
              <section>
                <h2 className="text-lg font-bold text-black mb-4">Job Description</h2>
                <p className="text-sm text-gray-600 leading-relaxed">{job.fullDescription || job.description}</p>
              </section>

              {/* Description */}
              <section>
                <h2 className="text-lg font-bold text-black mb-4">Description</h2>
                <p className="text-sm text-gray-600 leading-relaxed">{job.fullDescription || job.description}</p>
              </section>

              {/* Skills Required */}
              <section>
                <h2 className="text-lg font-bold text-black mb-4">Skills Required</h2>
                <p className="text-sm text-gray-600 leading-relaxed">{job.skillsRequired || 'Skills not specified'}</p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
