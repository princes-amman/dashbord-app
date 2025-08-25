import { Home, Calendar, FileText, Lock, AlertCircle, Layers, Clipboard, Map } from "lucide-react";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-gray-900 text-white flex flex-col p-4">
      <h2 className="text-2xl font-bold mb-6">PLUG</h2>
      <nav className="flex flex-col gap-3">
        <button className="flex items-center gap-2 p-2 rounded hover:bg-gray-700 text-left"><Home size={20}/> Dashboard</button>
        <button className="flex items-center gap-2 p-2 rounded hover:bg-gray-700 text-left"><Calendar size={20}/> Calendar</button>
        <button className="flex items-center gap-2 p-2 rounded hover:bg-gray-700 text-left"><FileText size={20}/> Extra Pages</button>
        <button className="flex items-center gap-2 p-2 rounded hover:bg-gray-700 text-left"><Lock size={20}/> Auth Pages</button>
        <button className="flex items-center gap-2 p-2 rounded hover:bg-gray-700 text-left"><AlertCircle size={20}/> Error Pages</button>
        <button className="flex items-center gap-2 p-2 rounded hover:bg-gray-700 text-left"><Layers size={20}/> Components</button>
        <button className="flex items-center gap-2 p-2 rounded hover:bg-gray-700 text-left"><Clipboard size={20}/> Forms</button>
        <button className="flex items-center gap-2 p-2 rounded hover:bg-gray-700 text-left"><Map size={20}/> Maps</button>
      </nav>
    </div>
  );
}
