"use client";
// import {Button } from "../../components/ui/Button";
import { useEffect, useState } from "react";
import axios from "axios";
import { 
  Settings, 
  UserCircle, 
  Mail, 
  Lock, 
  Globe, 
  Bell, 
  FileText,
  CheckCircle,
  ChevronDown,
  X
} from "lucide-react";


interface NotificationSettings {
  send_export_email: boolean;
  notify_different_email: boolean;
  different_email: string | null;
  timezone: string;
  default_export_format: string;
}

interface UserData {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  position?: string;
  company?: string;
  company_website?: string;
  discovery?: string;
  profile_picture?: string | null;
  profile_picture_url?: string | null;
  notification_settings: NotificationSettings;
}

interface UpdateUserPayload {
  first_name: string;
  last_name: string;
  position: string;
  company: string;
  company_website: string;
  how_discovered: string;
  notification_settings: {
    send_export_email: boolean;
    notify_different_email: boolean;
    different_email: string;
    timezone: string;
    default_export_format: string;
  };
}


export default function ProfileSettings() {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [form, setForm] = useState<UpdateUserPayload>({
    first_name: "",
    last_name: "",
    position: "",
    company: "",
    company_website: "",
    how_discovered: "",
    notification_settings: {
      send_export_email: true,
      notify_different_email: false,
      different_email: "",
      timezone: "Asia/Kolkata",
      default_export_format: "Both",
    },
  });
  const [isLoading, setIsLoading] = useState(true);
  const baseUrl = import.meta.env.VITE_API_BASE_URL;
    const [showEmailPopup, setShowEmailPopup] = useState(false);
  const [newEmail, setNewEmail] = useState('');
  const [isEmailUpdating, setIsEmailUpdating] = useState(false);
// const [emailError, setEmailError] = useState(null);
    const [emailError, setEmailError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get(`${baseUrl}/user/api/user/`, {
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("access_token")}`,
          },
        });

        const u = response.data;
        setUserData(u);

        setForm({
          first_name: u.first_name || "",
          last_name: u.last_name || "",
          position: u.position || "",
          company: u.company || "",
          company_website: u.company_website || "",
          how_discovered: u.discovery || "",
          notification_settings: {
            send_export_email: u.notification_settings?.send_export_email ?? true,
            notify_different_email: u.notification_settings?.notify_different_email ?? false,
            different_email: u.notification_settings?.different_email || "",
            timezone: u.notification_settings?.timezone || "Asia/Kolkata",
            default_export_format: u.notification_settings?.default_export_format || "Both",
          },
        });
      } catch (error) {
        console.error("Error fetching user data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUser();
  }, []);

  const handleProfileUpdate = async () => {
    try {
      const token = sessionStorage.getItem("access_token");

      const response = await fetch(`${baseUrl}/user/api/user/`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Failed to update profile");
      }

      alert("Profile updated successfully!");
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Failed to update profile.");
    }
  };

   const handleEmailUpdateRequest = async () => {
    if (!newEmail) {
      setEmailError("Please enter a valid email address");
      return;
    }
    
    setIsEmailUpdating(true);
    setEmailError(null);
    
    try {
      const token = sessionStorage.getItem("access_token");
      const response = await axios.post(
        `${baseUrl}/user/request-email-update/`,
        { 
          current_email: userData?.email,
          new_email: newEmail
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 200) {
        alert("Verification email sent to your new email address");
        setShowEmailPopup(false);
        setNewEmail('');
      }
    } catch (error: any) {
      console.error("Email update error:", error);
      setEmailError(
        error.response?.data?.detail || 
        "Failed to send update request. Please try again."
      );
    } finally {
      setIsEmailUpdating(false);
    }
  };


  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
            {showEmailPopup && (
<div className="fixed inset-0 bg-opacity-30 backdrop-blur-md flex items-center justify-center z-50">

          <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Mail className="w-5 h-5" /> Update Email Address
              </h3>
              <button 
                onClick={() => setShowEmailPopup(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <p className="text-gray-600 mb-4">
              Enter your new email address. We'll send a verification link to complete the update.
            </p>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                New Email Address
              </label>
              <input
                type="email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                placeholder="your.new@email.com"
              />
              {emailError && (
                <p className="text-red-500 text-sm mt-2">{emailError}</p>
              )}
            </div>
            
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowEmailPopup(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium"
                disabled={isEmailUpdating}
              >
                Cancel
              </button>
              <button
                onClick={handleEmailUpdateRequest}
                disabled={isEmailUpdating}
                className="px-4 py-2 bg-[#2d327e] text-white rounded-lg font-medium hover:bg-blue-700 disabled:bg-blue-300"
              >
                {isEmailUpdating ? "Sending..." : "Send Verification"}
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900">Account Settings</h1>
        <p className="text-gray-600 mt-2">Manage your profile and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* User Details Card */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 h-fit">
          <div className="flex flex-col items-center text-center mb-6">
            <div className="mb-4">
              {userData?.profile_picture_url ? (
                <img 
                  src={userData.profile_picture_url} 
                  className="w-24 h-24 rounded-full object-cover border-4 border-purple-100"
                  alt="Profile"
                />
              ) : (
                <div className="bg-gray-100 border-2 border-dashed rounded-full w-24 h-24 flex items-center justify-center">
                  <UserCircle className="w-12 h-12 text-gray-400" />
                </div>
              )}
            </div>
            
            <h2 className="text-xl font-bold">
              {userData?.first_name} {userData?.last_name}
            </h2>
            <p className="text-gray-600">{userData?.position}</p>
            <div className="mt-3 flex items-center justify-center text-sm text-gray-500">
              <Mail className="w-4 h-4 mr-1" />
              <span>{userData?.email}</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-gray-600">Account Status</span>
              <span className="px-3 py-1 bg-green-100 text-green-800 text-xs rounded-full flex items-center">
                <CheckCircle className="w-4 h-4 mr-1" /> Verified
              </span>
            </div>
            
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-gray-600">Member Since</span>
              <span className="text-sm">Jan 2023</span>
            </div>
            
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-gray-600">Timezone</span>
              <span className="text-sm">{form.notification_settings.timezone}</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Profile Section */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 mb-8">
            <div className="flex items-center gap-3 mb-6">
              <UserCircle className="w-6 h-6 text-[#2d327e]" />
              <h2 className="text-xl font-bold">Profile Information</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">First name</label>
                <input
                  type="text"
                  value={form.first_name}
                  onChange={(e) => setForm({ ...form, first_name: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Last name</label>
                <input
                  type="text"
                  value={form.last_name}
                  onChange={(e) => setForm({ ...form, last_name: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Position</label>
                <div className="relative">
                  <select
                    value={form.position}
                    onChange={(e) => setForm({ ...form, position: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent appearance-none"
                  >
                    <option>Outbound agency</option>
                    <option>In-house marketer</option>
                    <option>Freelancer</option>
                    <option>Other</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-3.5 w-5 h-5 text-gray-400" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Company</label>
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Company website</label>
                <input
                  type="text"
                  value={form.company_website}
                  onChange={(e) => setForm({ ...form, company_website: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">How you discovered us</label>
                <div className="relative">
                  <select
                    value={form.how_discovered}
                    onChange={(e) => setForm({ ...form, how_discovered: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent appearance-none"
                  >
                    <option>Google/Youtube Search</option>
                    <option>Social Media</option>
                    <option>Referral</option>
                    <option>Other</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-3.5 w-5 h-5 text-gray-400" />
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-row p-4 bg-blue-50 gap-4 rounded-lg border border-blue-100">
              <p className="text-sm text-blue-800">
                <span className="font-semibold">Your email address is:</span>{" "}
                {userData?.email || "Not available"}
              </p>
              <div className="flex flex-wrap gap-4">
                <button 
                onClick={() => setShowEmailPopup(true)}
                className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center">
                  <Mail className="w-4 h-4 mr-1.5" /> Update email
                </button>
                {/* <button className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center">
                  <Lock className="w-4 h-4 mr-1.5" /> Change password
                </button> */}
              </div>
            </div>
          </div>

          {/* Settings Section */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <Settings className="w-6 h-6 text-[#2d327e]" />
              <h2 className="text-xl font-bold">Preferences</h2>
            </div>

            <div className="space-y-6">
              {/* Notification Settings */}
              <div className="border border-gray-200 rounded-xl p-5">
                <h3 className="flex items-center gap-2 text-lg font-medium mb-4">
                  <Bell className="w-5 h-5 text-[#2d327e]" /> Notification settings
                </h3>
                
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Email notifications</p>
                      <p className="text-sm text-gray-600 mt-1">
                        Send me an email when my exported files are available
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="sr-only peer" 
                        checked={form.notification_settings.send_export_email}
                        onChange={() => setForm({
                          ...form,
                          notification_settings: {
                            ...form.notification_settings,
                            send_export_email: !form.notification_settings.send_export_email,
                          },
                        })}
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-900"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    {/* <div>
                      <p className="font-medium">Alternate email</p>
                      <p className="text-sm text-gray-600 mt-1">
                        Notify a different email than account one
                      </p>
                    </div> */}
                    {/* <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="sr-only peer" 
                        checked={form.notification_settings.notify_different_email}
                        onChange={() => setForm({
                          ...form,
                          notification_settings: {
                            ...form.notification_settings,
                            notify_different_email: !form.notification_settings.notify_different_email,
                          },
                        })}
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                    </label> */}
                  </div>
                  
                  {form.notification_settings.notify_different_email && (
                    <div className="mt-3">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Alternate email address</label>
                      <input
                        type="email"
                        value={form.notification_settings.different_email}
                        onChange={(e) => setForm({
                          ...form,
                          notification_settings: {
                            ...form.notification_settings,
                            different_email: e.target.value,
                          },
                        })}
                        placeholder="Enter different email"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Timezone Settings */}
              <div className="border border-gray-200 rounded-xl p-5">
                <h3 className="flex items-center gap-2 text-lg font-medium mb-4">
                  <Globe className="w-5 h-5 text-[#2d327e]" /> Timezone
                </h3>
                
                <div className="relative">
                  <select
                    value={form.notification_settings.timezone}
                    onChange={(e) => setForm({
                      ...form,
                      notification_settings: {
                        ...form.notification_settings,
                        timezone: e.target.value,
                      },
                    })}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent appearance-none"
                  >
                    <option>Asia/Kolkata</option>
                    <option>America/New_York</option>
                    <option>Europe/London</option>
                    <option>Pacific/Auckland</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-3.5 w-5 h-5 text-gray-400" />
                </div>
              </div>

              {/* Export Format */}
              <div className="border border-gray-200 rounded-xl p-5">
                <h3 className="flex items-center gap-2 text-lg font-medium mb-4">
                  <FileText className="w-5 h-5 text-[#2d327e]" /> Default export format
                </h3>
                
                <div className="relative">
                  <select
                    value={form.notification_settings.default_export_format}
                    onChange={(e) => setForm({
                      ...form,
                      notification_settings: {
                        ...form.notification_settings,
                        default_export_format: e.target.value,
                      },
                    })}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent appearance-none"
                  >
                    <option>Both</option>
                    <option>CSV</option>
                    <option>Excel</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-3.5 w-5 h-5 text-gray-400" />
                </div>
              </div>
            </div>
          </div>
          
          {/* Save Button */}
          <div className="mt-8 flex justify-end">
            <button
              onClick={handleProfileUpdate}
              // className="px-6 py-3 rounded-lg bg-[#2d327e] text-white hover:bg-blue-700 focus:ring-blue-500 disabled:bg-blue-300"
              className="px-4 py-2 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1  bg-[#2d327e] text-white hover:bg-blue-700 focus:ring-blue-500 disabled:bg-blue-300"
            >
              Save Changes
            </button>
            
          
          </div>
        </div>
      </div>
    </div>
  );
}