import "./App.css";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Nav } from "./components/nav/Nav";
import { EmployeeList } from "./components/employee-list/EmployeeList";
import { Organization } from "./components/organizataion/organization";
import { Footer } from "./components/footer/footer";
import Header from "./components/header/Header";

function App() {
  return (
    <Router>
      <Nav />
      <Header />

      <Routes>
        {/* Redirect default path to /employees */}
        <Route path="/" element={<Navigate to="/employees" replace />} />
        <Route path="/employees" element={<EmployeeList />} />
        <Route path="/organization" element={<Organization />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
