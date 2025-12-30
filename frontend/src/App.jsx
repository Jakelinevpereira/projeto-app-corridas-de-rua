import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Races from "./pages/Races";
import MyRaces from "./pages/MyRaces";
import Calendar from "./pages/Calendar";
import Results from "./pages/Results";
import Rules from "./pages/Rules";

function Layout({ children }) {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };
  
  return (
    <div className="app-container">
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="main-wrapper">
        <div 
          className={`sidebar-overlay ${isSidebarOpen ? 'visible' : ''}`}
          onClick={closeSidebar}
        ></div>
        <Sidebar isOpen={isSidebarOpen} closeSidebar={closeSidebar} />
        <main className="content-area">
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/races" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/races" element={<Races />} />
          <Route path="/my-races" element={<MyRaces />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/results" element={<Results />} />
          <Route path="/rules" element={<Rules />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
