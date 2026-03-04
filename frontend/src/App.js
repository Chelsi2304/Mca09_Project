import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreateProfile from "./pages/CreateProfile";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Contactx from "./pages/Contact";
import Contact from "./pages/Contact";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/create-profile" element={<CreateProfile />} />
        <Route path="/student-dashboard" element={<Dashboard />} />
        <Route path="/contact" element={<Contact />} />
        
        
      </Routes>
    </Router>
  );
}

export default App;