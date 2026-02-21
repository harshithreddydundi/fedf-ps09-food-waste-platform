import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Donor from "./pages/Donor";
import Admin from "./pages/Admin";
import Recipient from "./pages/Recipient";
import Analyst from "./pages/Analyst";

function App() {
  return (
    <Router>
      <div>

        {/* Navbar */}
        <div style={navStyle}>
          <h2 style={{ color: "white" }}>FoodShare - FEDF PS09</h2>
          <div>
            <Link style={navLink} to="/">Home</Link>
            <Link style={navLink} to="/donor">Food Donor</Link>
            <Link style={navLink} to="/recipient">Recipient</Link>
            <Link style={navLink} to="/admin">Admin</Link>
            <Link style={navLink} to="/analyst">Analyst</Link>
          </div>
        </div>

        {/* Page Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/donor" element={<Donor />} />
          <Route path="/recipient" element={<Recipient />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/analyst" element={<Analyst />} />
        </Routes>

      </div>
    </Router>
  );
}

const navStyle = {
  backgroundColor: "green",
  padding: "15px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center"
};

const navLink = {
  color: "white",
  marginLeft: "15px",
  textDecoration: "none",
  fontWeight: "bold"
};

export default App;