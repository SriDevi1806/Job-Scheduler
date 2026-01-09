import { useState } from "react";
import { createJob } from "../api/jobsApi";

export default function CreateJob({ refresh }) {
  const [taskName, setTaskName] = useState("");
  const [priority, setPriority] = useState("Low");
  const [payload, setPayload] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createJob({ taskName, priority, payload });
    setTaskName("");
    setPayload("");
    refresh();
  };

  return (
    <div className="bg-white shadow rounded-lg p-6 mb-6">
      <h2 className="text-lg font-semibold mb-4">Create New Job</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="border rounded p-2 w-full"
          placeholder="Task Name"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
          required
        />

        <select
          className="border rounded p-2 w-full"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <textarea
          className="border rounded p-2 w-full font-mono"
          rows="4"
          placeholder="Payload (any text or JSON)"
          value={payload}
          onChange={(e) => setPayload(e.target.value)}
        />

        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded">
          Create Job
        </button>
      </form>
    </div>
  );
}
