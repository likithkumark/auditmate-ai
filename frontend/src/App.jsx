import { Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";
import Evidence from "./pages/Evidence";
import Audits from "./pages/Audits";
import Risks from "./pages/Risks";


function App() {

  return (

    <Routes>

      <Route 
        path="/" 
        element={<LandingPage />} 
      />


      <Route 
        path="/dashboard" 
        element={<Dashboard />} 
      />


      <Route 
        path="/evidence" 
        element={<Evidence />} 
      />


      <Route 
        path="/audits" 
        element={<Audits />} 
      />


      <Route 
        path="/risks" 
        element={<Risks />} 
      />

    </Routes>

  );

}


export default App;