import { useState } from "react";
import { createEmployee, updateEmployee, patchEmployee, deleteEmployee } from "../api.js";

const emptyForm = { name: "", role: "", department: "", status: "active" };

export default function ContentArea({ employees, refresh }) {
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await updateEmployee(editingId, form); // PUT - full update
    } else {
      await createEmployee(form); // POST - create
    }
    setForm(emptyForm);
    setEditingId(null);
    refresh();
  };

  const startEdit = (employee) => {
    setEditingId(employee.id);
    setForm({ name: employee.name, role: employee.role, department: employee.department, status: employee.status });
  };

  const toggleStatus = async (employee) => {
    // PATCH - only the status field changes
    await patchEmployee(employee.id, { status: employee.status === "active" ? "inactive" : "active" });
    refresh();
  };

  const handleDelete = async (id) => {
    await deleteEmployee(id); // DELETE
    refresh();
  };

  return (
    <div className="mx-6 mt-6 mb-10 grid gap-6 lg:grid-cols-3">
      {/* Form */}
      <form onSubmit={handleSubmit} className="glass h-fit rounded-xl p-5">
        <h2 className="mb-4 text-lg font-semibold">
          {editingId ? "Edit Employee" : "Add Employee"}
        </h2>
        <div className="flex flex-col gap-3">
          <input
            name="name" value={form.name} onChange={handleChange} placeholder="Name" required
            className="rounded-lg bg-white/5 px-3 py-2 outline-none ring-1 ring-white/10 focus:ring-[var(--color-neon)]"
          />
          <input
            name="role" value={form.role} onChange={handleChange} placeholder="Role" required
            className="rounded-lg bg-white/5 px-3 py-2 outline-none ring-1 ring-white/10 focus:ring-[var(--color-neon)]"
          />
          <input
            name="department" value={form.department} onChange={handleChange} placeholder="Department" required
            className="rounded-lg bg-white/5 px-3 py-2 outline-none ring-1 ring-white/10 focus:ring-[var(--color-neon)]"
          />
          <select
            name="status" value={form.status} onChange={handleChange}
            className="rounded-lg bg-white/5 px-3 py-2 outline-none ring-1 ring-white/10 focus:ring-[var(--color-neon)]"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
          <button
            type="submit"
            className="rounded-lg bg-gradient-to-r from-[var(--color-neon)] to-[var(--color-neon-2)] py-2 font-medium text-black"
          >
            {editingId ? "Save Changes" : "Add Employee"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => { setEditingId(null); setForm(emptyForm); }}
              className="text-sm text-[var(--color-muted)] underline"
            >
              Cancel edit
            </button>
          )}
        </div>
      </form>

      {/* Table */}
      <div className="glass overflow-x-auto rounded-xl p-5 lg:col-span-2">
        <h2 className="mb-4 text-lg font-semibold">Employees</h2>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="text-[var(--color-muted)]">
              <th className="pb-2">Name</th>
              <th className="pb-2">Role</th>
              <th className="pb-2">Department</th>
              <th className="pb-2">Status</th>
              <th className="pb-2 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id} className="border-t border-white/5">
                <td className="py-2">{emp.name}</td>
                <td className="py-2">{emp.role}</td>
                <td className="py-2">{emp.department}</td>
                <td className="py-2">
                  <button
                    onClick={() => toggleStatus(emp)}
                    className={`rounded-full px-2 py-0.5 text-xs ${
                      emp.status === "active"
                        ? "bg-emerald-400/20 text-emerald-300"
                        : "bg-rose-400/20 text-rose-300"
                    }`}
                  >
                    {emp.status}
                  </button>
                </td>
                <td className="py-2 text-right">
                  <button onClick={() => startEdit(emp)} className="mr-3 text-[var(--color-neon-2)] hover:underline">
                    Edit
                  </button>
                  <button onClick={() => handleDelete(emp.id)} className="text-rose-400 hover:underline">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
