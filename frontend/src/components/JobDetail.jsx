import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getJobById } from "../api/jobsApi";

export default function JobDetail() {
  const { id } = useParams();
  const [job, setJob] = useState(null);

  useEffect(() => {
    const fetchJob = async () => {
      const res = await getJobById(id);
      setJob(res.data);
    };
    fetchJob();
  }, [id]);

  if (!job) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Job Detail</h2>

      <p><b>ID:</b> {job.id}</p>
      <p><b>Task:</b> {job.taskName}</p>
      <p><b>Status:</b> {job.status}</p>
      <p><b>Priority:</b> {job.priority}</p>

      <pre className="bg-gray-100 p-3 mt-3 rounded">
        {job.payload}
      </pre>
    </div>
  );
}
