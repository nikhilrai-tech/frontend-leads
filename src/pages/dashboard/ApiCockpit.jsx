import { Key, Copy, Code } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useState, useEffect, Link } from "react";
import {
  Calendar,
  CheckCircle,
  User,
  Send,
  ArrowUpRight,
  FileText,
} from "lucide-react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Button from "../../components/ui/Button2";

const data = [
  { date: "2022-03-11", value: 100 },
  { date: "2022-03-12", value: 50 },
  { date: "2022-03-13", value: 0 },
  { date: "2022-03-14", value: 75 },
  { date: "2022-03-15", value: 25 },
  { date: "2022-03-16", value: 90 },
  { date: "2022-03-17", value: 40 },
  { date: "2022-03-18", value: 60 },
  { date: "2022-03-19", value: 30 },
  { date: "2022-03-20", value: 85 },
  // Add more data points as needed
];
const baseUrl = import.meta.env.VITE_API_BASE_URL;

export default function ApiCockpit() {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [apiKey, setApiKey] = useState(null);
  const [error, setError] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [confirmInput, setConfirmInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [apiUsageData, setApiUsageData] = useState([]);
  const [apiRequests, setApiRequests] = useState([]);

  const resetFields = () => {
    setStartDate(null);
    // setEndDate(null);
  };
  const resetFielde = () => {
    // setStartDate(null);
    setEndDate(null);
  };

  useEffect(() => {
    getAPIKey();
    fetchApiRequests();

    fetchApiUsage();
  }, []);

  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(apiKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const fetchApiRequests = async () => {
    try {
      const response = await fetch(`${baseUrl}/recent-api-requests/`, {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("access_token")}`,
        },
      });

      if (!response.ok) throw new Error("Failed to fetch API requests");

      const data = await response.json();
      setApiRequests(data);
    } catch (error) {
      console.error("Error fetching API requests:", error);
    } finally {
      setLoading(false);
    }
  };
  const handleSeeDocs = () => {
    window.open("http://64.227.128.68:8000/api/docs/", "_blank");
  };

  const fetchApiUsage = async () => {
    try {
      const response = await fetch(`${baseUrl}/api-usage/`, {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("access_token")}`,
        },
      });

      if (!response.ok) throw new Error("Failed to fetch API usage data");

      const data = await response.json();
      setApiUsageData(data);
    } catch (err) {
      console.error("Error fetching API usage data:", err);
    } finally {
      setLoading(false);
    }
  };

  const getAPIKey = async () => {
    try {
      const token = sessionStorage.getItem("access_token");
      if (!token) throw new Error("Authentication required");
      const response = await fetch(`${baseUrl}/user/api-key/`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!response.ok) throw new Error("Failed to fetch plans");
      const apikey = await response.json();
      console.log(apikey.api_key);
      setApiKey(apikey.api_key);
    } catch (err) {
      setError(err.message);
    } finally {
    }
  };
  const generateAPIKey = async () => {
    if (confirmInput !== "delete") {
      setError("You must type 'delete' to proceed.");
      return;
    }

    try {
      const token = sessionStorage.getItem("access_token");
      if (!token) throw new Error("Authentication required");

      const response = await fetch(`${baseUrl}/user/generate-api-key/`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) throw new Error("Failed to generate API key");

      const apikey = await response.json();
      setApiKey(apikey.api_key);
      console.log("Generated new API key:", apikey.api_key);
      setShowConfirmModal(false);
      setConfirmInput("");
    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">API</h1>

      {/* API Information Section */}

        <div className="flex flex-col lg:flex-row gap-6 mb-6">
          {/* API Key Card - Modern Design */}
          <div className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-2xl border border-gray-100 shadow-sm flex-1 transform transition-transform hover:-translate-y-1">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex items-start">
                <div className="p-3 bg-purple-50 rounded-xl shadow-inner">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8 text-[#2d327e]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
                    />
                  </svg>
                </div>
              </div>

              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-gray-800 mb-2">
                      API Key
                    </h2>
                    <p className="text-gray-500">
                      Your personal access key for all API requests
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setShowConfirmModal(true);
                      setError(null);
                      setConfirmInput("");
                    }}
                    className="px-4 py-2 bg-[#2d327e] text-white rounded-lg hover:opacity-90 transition-opacity shadow-md flex items-center gap-2"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                      />
                    </svg>
                    Generate New Key
                  </button>
                </div>

                <div className="relative">
                  <div className="bg-gray-50 px-4 py-3 rounded-lg border border-gray-200 text-gray-700 font-mono flex items-center">
                    <div className="truncate flex-1">
                      {apiKey || "no key available..."}
                    </div>
                    <button
                      onClick={handleCopy}
                      className="ml-3 p-2 bg-white rounded-md border border-gray-200 hover:bg-gray-50 transition-colors"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 text-gray-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"
                        />
                      </svg>
                    </button>
                  </div>

                  {copied && (
                    <div className="absolute -top-2 right-14 bg-green-500 text-white text-xs px-2 py-1 rounded-lg shadow-md animate-fade-in">
                      Copied!
                    </div>
                  )}
                </div>

                <div className="mt-4 flex items-center text-sm text-gray-500">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 mr-1 text-yellow-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    />
                  </svg>
                  Keep your API key secure and never share it publicly
                </div>
              </div>
            </div>
          </div>

          {/* Documentation Card - Modern Design */}
          <div className="bg-gradient-to-br from-white to-blue-50 p-6 rounded-2xl border border-gray-100 shadow-sm flex-1 transform transition-transform hover:-translate-y-1">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex items-start">
                <div className="p-3 bg-blue-50 rounded-xl shadow-inner">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8 text-[#2d327e]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                    />
                  </svg>
                </div>
              </div>

              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-gray-800 mb-2">
                      API Documentation
                    </h2>
                    <p className="text-gray-500">
                      Comprehensive guides and references for our API
                    </p>
                  </div>

                  <button
                    onClick={handleSeeDocs}
                    className="px-4 py-2 bg-[#2d327e] text-white rounded-lg hover:opacity-90 transition-opacity shadow-md flex items-center gap-2"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    View Documentation
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                    <div className="text-blue-600 font-bold mb-2">
                      Getting Started
                    </div>
                    <p className="text-sm text-gray-600">
                      Quick setup guides and authentication
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                    <div className="text-blue-600 font-bold mb-2">
                      API Reference
                    </div>
                    <p className="text-sm text-gray-600">
                      Detailed endpoint documentation
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                    <div className="text-blue-600 font-bold mb-2">
                      Code Samples
                    </div>
                    <p className="text-sm text-gray-600">
                      Examples in multiple languages
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>


        {/* Usage Stats Section */}
        {/* <div className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl border border-gray-100 shadow-sm mb-6">
    <h2 className="text-xl font-bold text-gray-800 mb-6">API Usage</h2>
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
        <div className="flex items-center">
          <div className="p-2 bg-green-100 rounded-lg mr-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-800">98%</div>
            <div className="text-gray-600">Success Rate</div>
          </div>
        </div>
      </div>
      
      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
        <div className="flex items-center">
          <div className="p-2 bg-blue-100 rounded-lg mr-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-800">2,478</div>
            <div className="text-gray-600">Requests Today</div>
          </div>
        </div>
      </div>
      
      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
        <div className="flex items-center">
          <div className="p-2 bg-purple-100 rounded-lg mr-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-800">42ms</div>
            <div className="text-gray-600">Average Latency</div>
          </div>
        </div>
      </div>
    </div>
  </div> */}
      </div>

      {/* Last 30 Days API Usage */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm mb-6">
        <h2 className="text-lg font-medium mb-4">Last 30 days API usage</h2>
        <div className="h-120 bg-gray-100 flex items-center justify-center text-gray-500">
          {loading ? (
            <p>Loading chart...</p>
          ) : (
            <div style={{ width: "100%", height: 400 }}>
              <ResponsiveContainer>
                <BarChart
                  data={apiUsageData}
                  margin={{
                    top: 20,
                    right: 30,
                    left: 20,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    dataKey="date"
                    angle={-45}
                    textAnchor="end"
                    interval={0}
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#8884d8" barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Last 30 days API calls */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
        <div className="w-full">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Last 30 days API calls
          </h2>

          {/* <div className="border border-gray-200 rounded-lg p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-x-4 gap-y-6">

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date Range
                </label>
                <div className="flex items-center gap-2 mb-1">

                  <DatePicker
                    selected={startDate}
                    onChange={(date) => setStartDate(date)}
                    selectsStart
                    startDate={startDate}
                    endDate={endDate}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                    placeholderText="Start Date"
                  />
                  <span className="text-gray-500">to</span>

                  <DatePicker
                    selected={endDate}
                    onChange={(date) => setEndDate(date)}
                    selectsEnd
                    startDate={startDate}
                    endDate={endDate}
                    minDate={startDate}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                    placeholderText="End Date"
                  />
                </div>
                <div className="flex gap-20">
                  <button
                    className="text-sm text-gray-700 hover:underline"
                    onClick={resetFields}
                  >
                    Reset
                  </button>
                  <button
                    className="text-sm text-gray-700 hover:underline"
                    onClick={resetFielde}
                  >
                    Reset
                  </button>
                </div>
              </div>


              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Enrichment status
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm appearance-none bg-white">
                  <option>Select enrichment status</option>
                </select>
              </div>


              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Webhook
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm appearance-none bg-white">
                  <option>Select webhook status</option>
                </select>
              </div>


              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Request id
                </label>
                <input
                  type="text"
                  placeholder="Search by uuid"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                />
              </div>


              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Requested data
                </label>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="work-mail"
                      className="h-4 w-4 text-[#2d327e] border-gray-300 rounded mr-2"
                    />
                    <label
                      htmlFor="work-mail"
                      className="text-sm text-gray-700"
                    >
                      Work mail
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="mobile-number"
                      className="h-4 w-4 text-[#2d327e] border-gray-300 rounded mr-2"
                    />
                    <label
                      htmlFor="mobile-number"
                      className="text-sm text-gray-700"
                    >
                      Mobile number
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div> */}

          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Task
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Stats
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Webhook attempts
                    </th>
                    {/* <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Details</th> */}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {loading ? (
                    <tr>
                      <td
                        colSpan="5"
                        className="px-6 py-4 text-center text-sm text-gray-500"
                      >
                        Loading...
                      </td>
                    </tr>
                  ) : (
                    apiRequests.map((req) => (
                      <tr key={req.request_id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="font-mono text-sm">
                            {req.request_id}
                          </div>
                          <div className="flex items-center mt-1 text-sm text-gray-500">
                            <Calendar className="h-4 w-4 mr-1" />
                            {new Date(req.created_at).toLocaleString()}
                          </div>
                        </td>

                        <td className="px-6 py-4 whitespace-nowrap">
                          <div
                            className={`flex items-center ${
                              req.status === "completed"
                                ? "text-green-600"
                                : req.status === "response_not_found"
                                ? "text-yellow-600"
                                : "text-gray-500"
                            }`}
                          >
                            <CheckCircle className="h-5 w-5 mr-1" />
                            <span>{req.status.replaceAll("_", " ")}</span>
                          </div>
                        </td>

                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex space-x-3">
                            <div className="flex items-center bg-purple-100 px-3 py-1 rounded-md">
                              <User className="h-4 w-4 text-[#2d327e] mr-1" />
                              <span>{req.stats.contacts}</span>
                            </div>
                            <div className="flex items-center bg-blue-100 px-3 py-1 rounded-md">
                              <Send className="h-4 w-4 text-blue-600 mr-1" />
                              <span>{req.stats.webhooks}</span>
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center text-green-600 mb-2">
                            <CheckCircle className="h-5 w-5 mr-1" />
                            <span>Success</span>
                          </div>
                          {/* <div className="flex space-x-4 text-sm">
                      <button className="flex items-center text-gray-600 hover:underline">
                        <FileText className="h-4 w-4 mr-1" />
                        See attempts
                      </button>
                      <button className="flex items-center text-gray-600 hover:underline">
                        <ArrowUpRight className="h-4 w-4 mr-1" />
                        Push again
                      </button>
                    </div> */}
                        </td>

                        {/* <td className="px-6 py-4 whitespace-nowrap">
                    <a href={req.details_url}>
                      <button className="flex items-center text-gray-600 hover:underline">
                        <span className="underline">See details</span>
                      </button>
                    </a>
                  </td> */}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      {showConfirmModal && (
        <div className="fixed inset-0 backdrop-blur-sm bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-sm shadow-lg">
            <h2 className="text-lg font-bold mb-2 text-gray-800">
              Confirm API Key Regeneration
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              This will <strong>delete your previous API key</strong>. Type{" "}
              <span className="font-mono bg-gray-100 px-1">delete</span> to
              confirm.
            </p>
            <input
              type="text"
              value={confirmInput}
              onChange={(e) => setConfirmInput(e.target.value)}
              placeholder='Type "delete"'
              className="w-full border px-3 py-2 rounded mb-4"
            />

            {error && <p className="text-sm text-red-500 mb-2">{error}</p>}

            <div className="flex justify-end gap-2">
              <button
                onClick={() => {
                  setShowConfirmModal(false);
                  setConfirmInput("");
                  setError(null);
                }}
                className="px-3 py-1 text-sm bg-gray-200 hover:bg-gray-300 rounded"
              >
                Cancel
              </button>
              <button
                onClick={generateAPIKey}
                disabled={confirmInput !== "delete"}
                className={`px-3 py-1 text-sm rounded ${
                  confirmInput === "delete"
                    ? "bg-red-600 text-white hover:bg-red-700"
                    : "bg-gray-300 text-gray-600 cursor-not-allowed"
                }`}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
