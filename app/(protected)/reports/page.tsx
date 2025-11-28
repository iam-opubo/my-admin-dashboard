'use client';

import { useState } from 'react';
import { Download, FileText } from 'lucide-react';
import Button from '@/components/Button';

const reportData = [
  {
    id: 1,
    title: 'Q4 Sales Report',
    date: '2024-11-20',
    type: 'Sales',
    status: 'Completed',
  },
  {
    id: 2,
    title: 'User Activity Analysis',
    date: '2024-11-18',
    type: 'Analytics',
    status: 'Completed',
  },
  {
    id: 3,
    title: 'Monthly Metrics Summary',
    date: '2024-11-15',
    type: 'Performance',
    status: 'Completed',
  },
  {
    id: 4,
    title: 'Customer Satisfaction Survey',
    date: '2024-11-10',
    type: 'Feedback',
    status: 'Completed',
  },
  {
    id: 5,
    title: 'Revenue Forecast',
    date: '2024-11-08',
    type: 'Finance',
    status: 'Pending',
  },
];

export default function ReportsPage() {
  const [selectedReports, setSelectedReports] = useState<number[]>([]);

  const handleSelectReport = (id: number) => {
    setSelectedReports((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleExportCSV = () => {
    const data = reportData.filter((r) => selectedReports.includes(r.id) || selectedReports.length === 0);
    const csv = [
      ['Title', 'Date', 'Type', 'Status'],
      ...data.map((r) => [r.title, r.date, r.type, r.status]),
    ]
      .map((r) => r.join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'reports.csv';
    a.click();
  };

  const handleExportPDF = () => {
    alert('PDF export would be generated here. For this demo, use a library like pdfkit or react-pdf.');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reports</h1>
          <p className="text-gray-600 mt-2">Generate and export reports</p>
        </div>
        <div className="flex gap-3">
          <Button onClick={handleExportCSV} variant="secondary" className="flex items-center gap-2">
            <Download size={20} />
            Export CSV
          </Button>
          <Button onClick={handleExportPDF} className="flex items-center gap-2">
            <Download size={20} />
            Export PDF
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left">
                <input
                  type="checkbox"
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedReports(reportData.map((r) => r.id));
                    } else {
                      setSelectedReports([]);
                    }
                  }}
                  className="rounded border-gray-300"
                />
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Title</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Date</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Type</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {reportData.map((report) => (
              <tr key={report.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <input
                    type="checkbox"
                    checked={selectedReports.includes(report.id)}
                    onChange={() => handleSelectReport(report.id)}
                    className="rounded border-gray-300"
                  />
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <FileText size={20} className="text-gray-400" />
                    <span className="font-medium text-gray-900">{report.title}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{report.date}</td>
                <td className="px-6 py-4 text-sm">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {report.type}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      report.status === 'Completed'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {report.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
