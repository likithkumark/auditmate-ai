import { Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";
import Evidence from "./pages/Evidence";
import Audits from "./pages/Audits";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/evidence" element={<Evidence />} />
      <Route path="/audits" element={<Audits />} />
    </Routes>
  );
}

export default App;