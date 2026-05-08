import React from 'react';
import { FileText } from 'lucide-react';

const Examinations = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="md:ml-64 mt-20 p-6 lg:p-8">
        <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
          <FileText size={48} className="mx-auto mb-4 text-blue-600 opacity-50" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Examinations Management</h2>
          <p className="text-gray-500">This page will contain examination management features.</p>
        </div>
      </main>
    </div>
  );
};

export default Examinations;
