import { useEffect, useState } from "react";
import { getJobs } from "../api/jobsApi";
import CreateJob from "../components/CreateJob";
import JobTable from "../components/JobTable";

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);

  const loadJobs = () => {
    getJobs().then((res) => setJobs(res.data));
  };

  useEffect(() => {
    loadJobs();
  }, []);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Job Scheduler Dashboard</h1>
      <CreateJob refresh={loadJobs} />
      <JobTable jobs={jobs} refresh={loadJobs} />
    </div>
  );
}
