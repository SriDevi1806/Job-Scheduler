import axios from "axios";

const BASE_URL = "http://localhost:5000/jobs";

export const getJobs = () => axios.get(BASE_URL);

export const getJobById = (id) =>
  axios.get(`${BASE_URL}/${id}`);

export const createJob = (data) =>
  axios.post(BASE_URL, data);

export const runJob = (id) =>
  axios.post(`${BASE_URL}/run-job/${id}`);
