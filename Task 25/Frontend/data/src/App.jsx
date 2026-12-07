import { BrowserRouter, Routes, Route } from "react-router-dom";
import Admin from "../pages/Admin";
import User from "../pages/Admin";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin" element={<Admin />} />
        <Route path="/" element={<User />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;