import React, { useState } from "react";
import { Routes, Route, Outlet } from "react-router-dom";
import Header from "./Components/Header.jsx";
import Home from "./Pages/Home.jsx";
import Sidebar from "./Components/Sidebar.jsx";
import Recent from "./Components/Recent.jsx";
import LandingPage from "./Pages/LandingPage.jsx";
import Login from "./Pages/Login.jsx";
import { Toaster } from "react-hot-toast";

function MainLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  return (
    <div className="flex gap-2 bg-primary-extralight w-full text-primary-dark h-screen">
      <Toaster />
      <div className="flex-[1] hidden md:block h-screen sticky top-0">
        <Sidebar isOpen={true} toggleSidebar={toggleSidebar} />
      </div>

      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 md:hidden">
          <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
        </div>
      )}

      {/* Main content */}
      <div className="flex-[4] flex flex-col p-4 h-screen overflow-y-auto">
        <Header toggleSidebar={toggleSidebar} />
        <div className="flex-1">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<MainLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/home" element={<Home />} />
        <Route path="/recent" element={<Recent />} />
      </Route>
    </Routes>
  );
}

export default App;
