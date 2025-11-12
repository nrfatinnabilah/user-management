import { Home, Users, Settings } from "lucide-react";
import { useState } from "react";

export default function SideBar(){
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div
            className={`${
                isOpen ? "w-64" : "w-20"
            } bg-gray-800 text-white min-h-screen flex flex-col transition-all duration-300`} 
        >
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-4 focus:outline-none hover:bg-gray-700"
            >
                ☰
            </button>

            <nav className="flex-1">
                <ul className="space-y-2 mt-2">
                    <li className="flex items-center gap-3 p-3 hover:bg-gray-700 cursor-pointer">
                        <Home className="w-5 h-5"/>
                        {isOpen && <span>Dashboard</span>}
                    </li>
                    <li className="flex items-center gap-3 p-3 hover:bg-gray-700 cursor-pointer">
                        <Users className="w-5 h-5"/>
                        {isOpen && <span>Users</span>}
                    </li>
                    <li className="flex items-center gap-3 p-3 hover:bg-gray-700 cursor-pointer">
                        <Settings className="w-5 h-5"/>
                        {isOpen && <span>Settings</span>}
                    </li>
                </ul>
            </nav>

            {isOpen && (
                <div className="p-4 text-sm text-gray-400 border-t border-gray-700">
                    v1.0.0
                </div>
            )}
        </div>
    )
}