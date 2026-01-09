import { runJob } from "../api/jobsApi";
import { Link } from "react-router-dom";

export default function JobTable({ jobs, refresh }) {
  const handleRun = async (id) => {
    await runJob(id);
    refresh();
  };

  return (
    <table className="w-full border">
      <thead>
        <tr className="bg-gray-100">
          <th className="border p-2">ID</th>
          <th className="border p-2">Task</th>
          <th className="border p-2">Priority</th>
          <th className="border p-2">Status</th>
          <th className="border p-2">Action</th>
        </tr>
      </thead>
      <tbody>
        {jobs.map((job) => (
          <tr key={job.id}>
            <td className="border p-2">{job.id}</td>
            <td className="border p-2">
              <Link
                className="text-blue-600 underline"
                to={`/jobs/${job.id}`}
              >
                {job.taskName}
              </Link>
            </td>
            <td className="border p-2">{job.priority}</td>
            <td className="border p-2">{job.status}</td>
            <td className="border p-2">
              <button
                onClick={() => handleRun(job.id)}
                className="bg-green-600 text-white px-3 py-1 rounded"
              >
                Run
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
