const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());

app.use(express.json());

let employees = [
  {
    id: 1,
    name: "Aarav Sharma",
    role: "Frontend Developer",
    department: "Engineering",
    status: "active",
  },
  {
    id: 2,
    name: "Priya Nair",
    role: "UI/UX Designer",
    department: "Design",
    status: "active",
  },
  {
    id: 3,
    name: "Rohan Mehta",
    role: "Backend Developer",
    department: "Engineering",
    status: "inactive",
  },
  {
    id: 4,
    name: "Sneha Kapoor",
    role: "HR Manager",
    department: "HR",
    status: "active",
  },
];
let nextId = 5;
app.get("/", (req, res) => {
  res.status(200).send("Admin Panel API is running. Try GET /api/employees");
});

app.get("/api/employees", (req, res) => {
  res.status(200).json(employees);
});

app.get("/api/employees/:id", (req, res) => {
  const employee = employees.find((e) => e.id === Number(req.params.id));

  if (!employee) {
    return res.status(404).json({ message: "Employee not found" });
  }

  res.status(200).json(employee);
});

app.post("/api/employees", (req, res) => {
  const { name, role, department, status } = req.body;

  if (!name || !role || !department) {
    return res
      .status(400)
      .json({ message: "name, role and department are required" });
  }

  const newEmployee = {
    id: nextId++,
    name,
    role,
    department,
    status: status || "active",
  };

  employees.push(newEmployee);
  res.status(201).json(newEmployee);
});

app.put("/api/employees/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = employees.findIndex((e) => e.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Employee not found" });
  }

  const { name, role, department, status } = req.body;

  if (!name || !role || !department || !status) {
    return res
      .status(400)
      .json({
        message: "name, role, department and status are all required for PUT",
      });
  }

  employees[index] = { id, name, role, department, status };
  res.status(200).json(employees[index]);
});

app.patch("/api/employees/:id", (req, res) => {
  const id = Number(req.params.id);
  const employee = employees.find((e) => e.id === id);

  if (!employee) {
    return res.status(404).json({ message: "Employee not found" });
  }

  Object.assign(employee, req.body);
  res.status(200).json(employee);
});

app.delete("/api/employees/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = employees.findIndex((e) => e.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Employee not found" });
  }

  const deleted = employees.splice(index, 1);
  res.status(200).json({ message: "Employee deleted", employee: deleted[0] });
});

app.listen(PORT, () => {
  console.log(`Admin Panel backend running on http://localhost:${PORT}`);
});
