import React, { useEffect, useState } from "react";
import axios from "axios";

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [cvFile, setCvFile] = useState(null);
  const [message, setMessage] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [companyFilter, setCompanyFilter] = useState("");

  useEffect(() => {
    fetchAllJobs();
  }, []);

  const fetchAllJobs = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/jobs/job-list");
      setJobs(res.data);
    } catch (err) {
      console.error("Error fetching jobs:", err);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      fetchAllJobs();
      return;
    }
    try {
      const res = await axios.get(
        `http://localhost:8080/api/jobs/search?keyword=${encodeURIComponent(
          searchQuery
        )}`
      );
      setJobs(res.data);
    } catch (err) {
      console.error("Error searching jobs:", err);
    }
  };

  const handleFilter = async () => {
    if (!locationFilter && !companyFilter) {
      fetchAllJobs();
      return;
    }
    try {
      const res = await axios.get(
        `http://localhost:8080/api/jobs/filter?location=${encodeURIComponent(
          locationFilter
        )}&company=${encodeURIComponent(companyFilter)}`
      );
      setJobs(res.data);
    } catch (err) {
      console.error("Error filtering jobs:", err);
    }
  };

  const handleApply = async (jobId) => {
    if (!cvFile) {
      setMessage("Please upload your CV before applying.");
      return;
    }

    const formData = new FormData();
    formData.append("cv", cvFile);

    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        `http://localhost:8080/applications/apply/${jobId}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(`Applied successfully to job: ${res.data.job.title}`);
      setSelectedJob(null);
      setCvFile(null);
    } catch (error) {
      console.error("Error applying:", error);
      setMessage("Failed to apply. Please try again.");
    }
  };

  return (
    <div className="p-8 pt-24 bg-gradient-to-br from-gray-900 via-black to-gray-950 min-h-screen text-gray-100">
      <h1 className="text-4xl font-extrabold text-center mb-10 tracking-tight text-white drop-shadow-md">
        🚀 Available Jobs
      </h1>

      {message && (
        <div className="mb-6 text-center">
          <p className="inline-block bg-green-900/30 text-green-400 px-4 py-2 rounded-lg shadow-md">
            {message}
          </p>
        </div>
      )}

      <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-10">
        <input
          type="text"
          placeholder="🔍 Search by keyword..."
          className="w-full md:w-72 px-4 py-2 rounded-lg border border-gray-700 bg-gray-800 text-gray-200 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button
          className="px-5 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium shadow-md hover:opacity-90 transition"
          onClick={handleSearch}
        >
          Search
        </button>

        <input
          type="text"
          placeholder="📍 Location"
          className="w-full md:w-52 px-4 py-2 rounded-lg border border-gray-700 bg-gray-800 text-gray-200 placeholder-gray-400 focus:ring-2 focus:ring-green-500 focus:outline-none shadow-sm"
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
        />
        <input
          type="text"
          placeholder="🏢 Company"
          className="w-full md:w-52 px-4 py-2 rounded-lg border border-gray-700 bg-gray-800 text-gray-200 placeholder-gray-400 focus:ring-2 focus:ring-green-500 focus:outline-none shadow-sm"
          value={companyFilter}
          onChange={(e) => setCompanyFilter(e.target.value)}
        />
        <button
          className="px-5 py-2 rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 text-white font-medium shadow-md hover:opacity-90 transition"
          onClick={handleFilter}
        >
          Filter
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        { jobs.map((job) => (
          <div
            key={job.id}
            className="bg-gray-800/70 backdrop-blur-md p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-700"
          >
            <h2 className="text-2xl font-semibold text-white">{job.title}</h2>
            <p className="text-gray-300 mt-1">
              {job.company} — <span className="italic text-gray-400">{job.location}</span>
            </p>
            <p className="text-sm text-gray-500 mt-2">
              ⏳ Expires: {new Date(job.expiryDate).toLocaleDateString()}
            </p>

            <button
              className="mt-6 w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-medium py-2.5 rounded-xl hover:opacity-90 transition"
              onClick={() => setSelectedJob(job.id)}
            >
              Apply Now
            </button>

            {selectedJob === job.id && (
              <div className="mt-6 border-t border-gray-700 pt-4">
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => setCvFile(e.target.files[0])}
                  className="block w-full text-sm text-gray-300 mb-3 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-900/30 file:text-blue-400 hover:file:bg-blue-800/40"
                />
                <div className="flex gap-3">
                  <button
                    className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-2 rounded-lg hover:opacity-90 transition"
                    onClick={() => handleApply(job.id)}
                  >
                    Submit
                  </button>
                  <button
                    className="flex-1 bg-gray-700 text-gray-300 py-2 rounded-lg hover:bg-gray-600 transition"
                    onClick={() => setSelectedJob(null)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}

        {jobs.length === 0 && (
          <p className="text-center col-span-full text-gray-400 italic">
            No jobs found matching your criteria. 🔎
          </p>
        )}
      </div>
    </div>
  );
};

export default JobList;
