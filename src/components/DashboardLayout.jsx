import { useState, useEffect } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import axios from "axios";
import { useUserStore } from "../stores/userStore";
import { X, Menu, ChevronLeft, ChevronRight,  LogOut } from 'lucide-react'; // Or your icon library
import image from "../assets/face2.png";


export default function DashboardLayout() {
  const [language, setLanguage] = useState("EN");
  // const [sidebarOpen, setSidebarOpen] = useState(true); // 👈 works for all views
    const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false); // Manage collapsed state here
  const [credits, setCredits] = useState(null);
  const [name, setName] = useState("");

  const { user } = useUserStore();
  const navigate = useNavigate();
  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  // const credits_subs = localStorage.getItem("credits_subs");
    const local_user = JSON.parse(localStorage.getItem("userData"));

  const fetchCredits = async () => {
    try {
      const response = await fetch(`${baseUrl}/api/user/credits/`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${sessionStorage.getItem("access_token")}`, // Include token if needed
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch credits");
      }

      const data = await response.json();
      setCredits(data.credits);
      console.log("Credits fetched:", data);
    } catch (error) {
      console.error("Error fetching credits:", error);
    }
  };
  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "EN" ? "FR" : "EN"));
  };

  const handleLogout = async () => {
    const refresh_token = localStorage.getItem("ref_token");
    const access_token = sessionStorage.getItem("access_token");

    try {
      await fetch(`${baseUrl}/user/logout/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${access_token}`,
        },
        body: JSON.stringify({ refresh: refresh_token }),
      });

      localStorage.removeItem("userData");
      localStorage.removeItem("ref_token");
      sessionStorage.removeItem("access_token");
      navigate("/login");
    } catch (error) {
      console.error("Error during logout:", error);
    }
  };

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get(`${baseUrl}/user/api/user/`, {
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("access_token")}`,
          },
        });
        setName(`${response.data.first_name} ${response.data.last_name}`);
        // setCredits(response.data.credit);
      } catch (error) {
        console.error("Error fetching user data:", error);
        navigate("/login");
      }
    };
    fetchCredits();

    fetchUser();
  }, [navigate]);

return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar Container - Handles mobile open/close */}
      <div
        className={`${
          sidebarOpen ? "w-64" : "w-0"
        } md:w-auto transition-all duration-300 overflow-hidden`}
      >
        <Sidebar 
          isOpen={sidebarOpen} 
          onClose={() => setSidebarOpen(false)}
          isCollapsed={isCollapsed}
        />
      </div>

      {/* Main content area */}
      <div className={`flex-1 overflow-auto bg-gray-100 transition-margin duration-300 ${
        isCollapsed ? "md:ml-0" : "md:ml-0"
      }`}>
        {/* Sticky Header */}
        <div className="sticky top-0 z-40 bg-white flex items-center py-2 px-4 shadow-sm">
          {/* Mobile menu button */}
          <button 
            onClick={() => setSidebarOpen((prev) => !prev)}
            className="md:hidden mr-2"
          >
            {sidebarOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
          
          {/* Desktop collapse button */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden md:flex items-center text-gray-500 hover:text-gray-700 transition-colors"
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isCollapsed ? (
              <ChevronRight className="h-8 w-8" />
            ) : (
              <ChevronLeft className="h-8 w-8" />
            )}
            <span className="ml-2 text-sm">
              {isCollapsed ? "Expand" : "Collapse"}
            </span>
          </button>
          
          {/* Spacer */}
          <div className="flex-1" />
          
          {/* Top-right actions */}
          <div className="flex items-center gap-4">
            {/* Credits display */}
            <div className="bg-yellow-300 text-[#2d327e] text-xs px-2.5 py-1 rounded-full flex items-center font-semibold">
              <span>{/*credits_subs || user?.credits*/} {credits}</span>
              <span className="ml-1">credits</span>
            </div>

            {/* Language selector */}
            {/* <button
              onClick={toggleLanguage}
              className="px-4 py-2 bg-white border border-gray-200 hover:border-purple-300 text-gray-700 rounded-xl hover:bg-purple-50 transition duration-200 flex items-center gap-2"
            >
              <span className="text-sm font-medium">EN</span>
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button> */}

            {/* User profile */}
            <div
              className="flex items-center gap-3 group cursor-pointer"
              // onClick={handleLogout}
              role="button"
              tabIndex={0}
            >
              <div className="relative">
                <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center text-xl font-semibold text-purple-800 shadow-sm transition-transform duration-300 group-hover:scale-105">
                  <div className="absolute inset-0 border-2 border-white/30 rounded-full" />
                                      <img
                        src={image}
                        alt="Logo"
                        className="h-12 w-12 text-white color-white"
                      />
                </div>
              </div>
              <div className="hidden md:flex flex-col items-center">
                <span className="text-md font-medium text-gray-800">
                  {local_user?.first_name} {local_user?.last_name}
                </span>
                                  <button
                    onClick={handleLogout}
                    className={`inline-flex items-center justify-center text-xs bg-red-700 hover:bg-red-800 text-white px-3 py-1 rounded-lg transition-all duration-200 ${
                      isCollapsed ? "md:p-2 md:w-10 md:h-10 md:rounded-full" : ""
                    }`}
                    title="Logout"
                  >
                    {isCollapsed ? (
                      <LogOut size={20} className="text-white" />
                    ) : (
                      <>
                        <LogOut size={14} className="mr-1 text-white" />
                        Logout
                      </>
                    )}
                  </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="p-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
