import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import DashboardCards from "./components/DashboardCards.jsx";
import ContentArea from "./components/ContentArea.jsx";
import { getEmployees } from "./api.js";

export default function App() {
  const [employees, setEmployees] = useState([]);

  const refresh = async () => {
    const data = await getEmployees(); // GET
    setEmployees(data);
  };

  useEffect(() => {
    refresh();
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <DashboardCards employees={employees} />
      <ContentArea employees={employees} refresh={refresh} />
    </div>
  );
}
