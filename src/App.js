import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";  // 👈 Import Dashboard

export default function App() {
  return (
    <div className="flex">
      <Sidebar />   {/* Sidebar on left */}
      <div className="flex-1 flex flex-col bg-gray-100">
        <Navbar />   {/* Navbar at top */}
        <Dashboard /> {/* 👈 This will render directly */}
      </div>
    </div>
  );
}

