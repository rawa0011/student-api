import axios from "axios";
 
// The address of the backend. Vite reads VITE_API_URL from the .env file.
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
 
// One configured axios instance: every request starts from this address
const api = axios.create({
  baseURL: `${API_URL}/api/students`
});
 
// GET /api/students  ->  an array of students
export async function getStudents() {
  const res = await api.get("");
  return res.data.data;
}
 
// POST /api/students  ->  the newly created student
export async function createStudent(student) {
  const res = await api.post("", student);
  return res.data.data;
}
 
// PUT /api/students/:id  ->  the updated student
export async function updateStudent(id, changes) {
  const res = await api.put(`/${id}`, changes);
  return res.data.data;
}
 
// DELETE /api/students/:id  ->  the deleted student
export async function deleteStudent(id) {
  const res = await api.delete(`/${id}`);
  return res.data.data;
}
 
// Turn any axios error into one short message a user can read
export function getErrorMessage(err) {
  if (err.response) {
    // The server answered with an error status (400, 404, 500, ...)
    return err.response.data?.error || `Request failed (status ${err.response.status})`;
  }
  // No response at all: server down, wrong address, or blocked by CORS
  return "Cannot reach the server. Is the API running?";
}
