import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Briefcase,
  Search,
  FileText,
  Settings,
  Layers,
  CreditCard,
  User,
  ExternalLink,
  X,
  LogOut,
  Mail,
  CheckCircle,
  UserCircle,
  Smile,
  UserRound,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import faceLogo from "../assets/face.png";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useUserStore } from "../stores/userStore";
import Button from "./ui/Button2";

export default function Sidebar({ isOpen, onClose, isCollapsed }) {
  const location = useLocation();
  const path = location.pathname;
  const local_user = JSON.parse(localStorage.getItem("userData"));
  // const [isCollapsed, setIsCollapsed] = useState(false);
  const navigate = useNavigate();
  const [name, setName] = useState("");
  // const [credits, setCredits] = useState(null);
  const { user } = useUserStore();

  const baseUrl = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    // const fetchUser = async () => {
    //   try {
    //     const response = await axios.get(`${baseUrl}/user/api/user/`, {
    //       headers: {
    //         Authorization: `Bearer ${sessionStorage.getItem("access_token")}`,
    //       },
    //     });
    //     setName(`${response.data.first_name} ${response.data.last_name}`);
    //     // setCredits(response.data.credits);
    //     console.log("User data:", response.data);
    //   } catch (error) {
    //     console.error("Error fetching user data:", error);
    //   }
    // };

    // fetchUser();
  }, []);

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

return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed z-50 top-0 left-0 h-full bg-[#2d327e] shadow-2xl transform transition-all duration-300 ease-in-out 
          ${isOpen ? "translate-x-0" : "-translate-x-full"} 
          md:translate-x-0 md:static
          ${isCollapsed ? "md:w-20" : "md:w-64"}`}
      >
        <div className="flex flex-col h-full w-full">
          {/* Header */}
          <div className={`p-6 flex items-center justify-center border-b border-slate-700/50 ${
            isCollapsed ? "" : "md:justify-between"
          }`}>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-b from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              {!isCollapsed && (
                <span className="text-white text-xl font-bold tracking-tight">
                  SmallBigLeads
                </span>
              )}
            </div>
          </div>

          <div className="flex-1 overflow-auto py-2">
            <NavItem
              to="/dashboard"
              icon={<Home size={18} />}
              label="Dashboard"
              active={path === "/dashboard"}
              collapsed={isCollapsed}
            />

            <div className="mt-8">
              {!isCollapsed && <SectionHeader title="Enrich" />}
              <NavItem
                to="/dashboard/single-lookup"
                icon={<Search size={18} />}
                label="Single Lookup"
                indent={!isCollapsed}
                active={path === "/dashboard/single-lookup"}
                collapsed={isCollapsed}
              />
              <NavItem
                to="/dashboard/file-enrichment"
                icon={<FileText size={18} />}
                label="File Enrichment"
                indent={!isCollapsed}
                active={path === "/dashboard/file-enrichment"}
                collapsed={isCollapsed}
              />
            </div>

            <div className="mt-8">
              {!isCollapsed && <SectionHeader title="Connection" />}
              <NavItem
                to="/dashboard/api"
                icon={<Settings size={18} />}
                label="API"
                indent={!isCollapsed}
                active={path === "/dashboard/api"}
                collapsed={isCollapsed}
              />
              <NavItem
                to="/dashboard/integrations"
                icon={<Layers size={18} />}
                label="Integrations"
                indent={!isCollapsed}
                active={path === "/dashboard/integrations"}
                collapsed={isCollapsed}
              />
            </div>

            <div className="mt-8">
              {!isCollapsed && <SectionHeader title="Account" />}
              <NavItem
                to="/dashboard/subscription-done"
                icon={<CreditCard size={18} />}
                label="Subscription"
                indent={!isCollapsed}
                active={path === "/dashboard/subscription-done"}
                collapsed={isCollapsed}
              />
              <NavItem
                to="/dashboard/billing"
                icon={<CreditCard size={18} />}
                label="Billing"
                indent={!isCollapsed}
                active={path === "/dashboard/billing"}
                collapsed={isCollapsed}
              />
              <NavItem
                to="/dashboard/profile"
                icon={<User size={18} />}
                label="Profile & Settings"
                indent={!isCollapsed}
                active={path === "/dashboard/profile"}
                collapsed={isCollapsed}
              />
              <NavItem
                to="/dashboard/analytics"
                icon={<FileText size={18} />}
                label="Analytics"
                indent={!isCollapsed}
                active={path === "/dashboard/analytics"}
                collapsed={isCollapsed}
              />
              <ExternalNavItem
                onClick={() => {
                  onClose();
                  window.open("http://64.227.128.68:8000/api/docs/", "_blank");
                }}
                icon={<ExternalLink size={18} />}
                label="API Documentation"
                indent={!isCollapsed}
                collapsed={isCollapsed}
              />
            </div>
            
            {/* <div className={`border border-slate-700/50 mx-4 pt-4 ${isCollapsed ? "md:pt-2 md:pb-2" : ""}`}>
              <div className={`rounded-xl ${isCollapsed ? "md:p-1" : "p-4"}`}>
                <div className={`flex flex-col items-center text-center ${isCollapsed ? "md:gap-1" : ""}`}>
                  <div className="mb-1 w-12 h-12">
                    {local_user?.profile_picture_url ? (
                      <img
                        src={local_user.profile_picture_url}
                        className="w-10 h-10 rounded-full object-cover border-4 border-yellow-500"
                        alt="Profile"
                      />
                    ) : (
                      <div className="bg-white rounded-full w-12 h-12 flex items-center justify-center">
                        <span className="text-[#2d327e] font-bold text-lg">JD</span>
                      </div>
                    )}
                  </div>

                  {!isCollapsed && (
                    <>
                      <h2 className="text-white text-md font-semibold">
                        {name}
                      </h2>
                      <p className="text-slate-400 text-xsm">
                        {local_user?.position}
                      </p>
                    </>
                  )}

                  {!isCollapsed && (
                    <div className="mt-1 flex items-center justify-center text-sm text-gray-400">
                      <span className="mr-1 text-yellow-300 text-md">
                        {local_user?.credits} credits{" "}
                      </span>
                      <span className="text-xs"> available</span>
                    </div>
                  )}

                  <button
                    onClick={handleLogout}
                    className={`mt-2 inline-flex items-center justify-center text-xs bg-red-700 hover:bg-red-800 text-white px-3 py-1 rounded-lg transition-all duration-200 ${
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
            </div> */}
          </div>
        </div>
      </div>
    </>
  );
}

const SectionHeader = ({ title }) => {
  return (
    <div className="px-4 py-2 text-xs uppercase text-gray-400 tracking-wider">
      {title}
    </div>
  );
};

const NavItem = ({ to, icon, label, active, indent, collapsed, onClick }) => {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`flex items-center py-3 px-4 rounded-l-lg transition-colors duration-200 ${
        active
          ? "bg-white text-[#2d327e]"
          : "text-gray-300 hover:bg-slate-700/50"
      } ${indent ? "ml-4" : ""} ${collapsed ? "md:justify-center md:px-0 md:ml-0" : ""}`}
    >
      <div className="flex items-center">
        {icon}
        {!collapsed && (
          <span className={`ml-3 ${active ? "font-medium" : ""}`}>{label}</span>
        )}
      </div>
    </Link>
  );
};

const ExternalNavItem = ({ icon, label, indent, onClick, collapsed }) => {
  return (
    <button
      onClick={onClick}
      className={`flex items-center py-3 px-4 rounded-l-lg transition-colors duration-200 w-full text-left text-gray-300 hover:bg-slate-700/50 ${
        indent ? "ml-4" : ""
      } ${collapsed ? "md:justify-center md:px-0 md:ml-0" : ""}`}
    >
      <div className="flex items-center">
        {icon}
        {!collapsed && <span className="ml-3">{label}</span>}
      </div>
    </button>
  );
};