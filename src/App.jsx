import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Hideout from "./pages/Hideout";
import Quests from "./pages/Quests";

export default function App() {
  return (
    <Router>
      <nav className="flex p-4 bg-gray-800 text-white space-x-4 sticky top-0 z-50">
        <Link to="/" className="hover:text-green-500">Dashboard</Link>
        <Link to="/hideout" className="hover:text-green-500">Hideout</Link>
        <Link to="/quests" className="hover:text-green-500">Kappa Quests</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/hideout" element={<Hideout />} />
        <Route path="/quests" element={<Quests />} />
      </Routes>
    </Router>
  );
}
