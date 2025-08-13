import React, { useEffect, useState } from "react";

export default function Reports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Later we will fetch reports from backend
    // For now, using dummy data
    const dummyReports = [
      {
        id: 1,
        title: "Blood Test Report",
        date: "2025-08-10",
        type: "Lab Report",
        fileUrl: "#"
      },
      {
        id: 2,
        title: "Prescription - Dr. Smith",
        date: "2025-08-05",
        type: "Prescription",
        fileUrl: "#"
      }
    ];
    setReports(dummyReports);
    setLoading(false);
  }, []);

  if (loading) {
    return <div className="p-4">Loading reports...</div>;
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">My Reports</h1>
      {reports.length === 0 ? (
        <p className="text-gray-500">No reports found.</p>
      ) : (
        <div className="grid gap-4">
          {reports.map((report) => (
            <div
              key={report.id}
              className="p-4 bg-white shadow rounded-md flex justify-between items-center"
            >
              <div>
                <h2 className="text-lg font-semibold text-gray-700">
                  {report.title}
                </h2>
                <p className="text-sm text-gray-500">
                  {report.type} • {report.date}
                </p>
              </div>
              <a
                href={report.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:underline"
              >
                View
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
