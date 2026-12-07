const BASE_URL = "http://localhost:5000/api/employees";

export async function getEmployees() {
  const res = await fetch(BASE_URL);
  return res.json();
}

export async function createEmployee(data) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function updateEmployee(id, data) {
  // full replace -> PUT
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function patchEmployee(id, partialData) {
  // partial update -> PATCH
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(partialData),
  });
  return res.json();
}

export async function deleteEmployee(id) {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  return res.json();
}
