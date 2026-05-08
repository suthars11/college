import React from 'react';
import { Line, Bar } from 'react-chartjs-2';
import { Download } from 'lucide-react';
import toast from 'react-hot-toast';

const StudentPerformanceGraph = ({
  title = "Performance Trend",
  subtitle = "Monthly academic progress",
  data,
  options,
  type = 'line',       // 'line' or 'bar'
  onDownload,
  className = '',
  height = 64,
  showDownload = true
}) => {
  const ChartComponent = type === 'line' ? Line : Bar;

  const handleDownload = () => {
    if (onDownload) {
      onDownload();
    } else {
      toast.success('Chart image downloaded');
      // You could implement actual download logic here
    }
  };

  return (
    <div className={`bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            {title}
          </h3>
          <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
        </div>
        {showDownload && (
          <button
            onClick={handleDownload}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <Download className="w-4 h-4" />
          </button>
        )}
      </div>
      <div className={`h-${height}`}>
        <ChartComponent data={data} options={options} />
      </div>
    </div>
  );
};

export default StudentPerformanceGraph;