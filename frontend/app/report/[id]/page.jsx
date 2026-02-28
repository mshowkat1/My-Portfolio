'use client';

import { useEffect, useState } from 'react';
import { request } from '../../../lib/api';

export default function ReportPage({ params }) {
  const [report, setReport] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadReport = async () => {
      try {
        const data = await request(`/interview/report/${params.id}`);
        setReport(data);
      } catch (err) {
        setError(err.message);
      }
    };

    loadReport();
  }, [params.id]);

  if (error) return <p className="text-red-500">{error}</p>;
  if (!report) return <p>Loading report...</p>;

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <div className="rounded-xl border bg-white p-5 dark:bg-gray-900">
        <p className="text-sm text-gray-500">Overall Score</p>
        <p className="text-3xl font-bold">{report.overallScore}</p>
      </div>
      <div className="rounded-xl border bg-white p-5 dark:bg-gray-900">
        <p className="text-sm text-gray-500">Technical</p>
        <p className="text-3xl font-bold">{report.technicalScore}</p>
      </div>
      <div className="rounded-xl border bg-white p-5 dark:bg-gray-900">
        <p className="text-sm text-gray-500">Communication</p>
        <p className="text-3xl font-bold">{report.communicationScore}</p>
      </div>
      <div className="rounded-xl border bg-white p-5 md:col-span-3 dark:bg-gray-900">
        <h3 className="mb-2 text-lg font-semibold">Feedback</h3>
        <p>{report.feedback}</p>
      </div>
    </div>
  );
}
