import React from 'react';
import { useApplications } from '../context/ApplicationsContext';
import { Briefcase, Calendar, Check, ChevronRight } from 'lucide-react';

const Applications: React.FC = () => {
  const { applications, toggleDone, updateStatus } = useApplications();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Applications</h1>
          <p className="text-gray-600">Track all jobs you've applied for and update their status.</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border">
          <div className="divide-y">
            {applications.length === 0 && (
              <div className="p-8 text-center text-gray-600">No applications yet. Apply to a job to see it here.</div>
            )}
            {applications.map((app) => (
              <div key={app.id} className="p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                <div className="md:col-span-6 flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Briefcase className="h-6 w-6 text-gray-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{app.jobTitle}</div>
                    <div className="text-gray-600 text-sm">{app.company}{app.location ? ` • ${app.location}` : ''}</div>
                  </div>
                </div>

                <div className="md:col-span-3 text-sm text-gray-600 flex items-center space-x-2">
                  <Calendar className="h-4 w-4" />
                  <span>Applied {new Date(app.appliedAt).toLocaleDateString()}</span>
                </div>

                <div className="md:col-span-2">
                  <select
                    value={app.status}
                    onChange={(e) => updateStatus(app.id, e.target.value as any)}
                    className="px-3 py-2 border rounded-lg text-sm w-full"
                  >
                    {['Applied','Under Review','Interview Scheduled','Rejected','Accepted','Completed'].map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-1 flex justify-end">
                  <button
                    onClick={() => toggleDone(app.id)}
                    className={`inline-flex items-center justify-center h-9 w-9 rounded-full border ${app.isDone ? 'bg-green-100 border-green-300' : 'bg-white border-gray-300'} hover:bg-green-50`}
                    title={app.isDone ? 'Marked done' : 'Mark as done'}
                  >
                    <Check className={`h-4 w-4 ${app.isDone ? 'text-green-600' : 'text-gray-500'}`} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Applications;


