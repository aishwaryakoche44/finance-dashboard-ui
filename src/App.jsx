import { useState } from "react";
import Navbar from "./Components/Navbar";
import Sidebar from "./Components/Sidebar";
import Dashboard from "./Pages/Dashboard";
import Reports from "./Pages/Reports";
import Settings from "./Pages/Seetings";

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [role, setRole] = useState("user");

  const renderPage = () => {
    switch (page) {
      case "dashboard":
        return <Dashboard role={role} />;
      case "reports":
        return <Reports />;
      case "settings":
        return <Settings />;
      default:
        return <Dashboard role={role} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar setPage={setPage} />

      <div className="flex flex-col flex-1">
        <Navbar role={role} setRole={setRole} />
        <div className="p-6 overflow-y-auto">{renderPage()}</div>
      </div>
    </div>
  );
}