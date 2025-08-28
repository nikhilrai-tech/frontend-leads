import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import {
  FiFile,
  FiCode,
  FiDatabase,
  FiArrowRight,
  FiUser,
  FiFileText,
  FiExternalLink,
  FiActivity,
  FiTrendingUp,
  FiLoader,
} from "react-icons/fi";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/inputs";
import { Label } from "../../components/ui/label";
import { Alert, AlertDescription } from "../../components/ui/alert";
import { Badge } from "../../components/ui/badge";
import { Separator } from "../../components/ui/separator";
import {
  FileIcon,
  Settings,
  Database,
  ExternalLink,
  FileText,
  Mail,
  Phone,
  Plus,
  User,
  Briefcase,
  Linkedin,
  X,
  Sparkles,
  TrendingUp,
  Merge
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const apiCallsData = [
  { date: "2025-02-11", calls: 5 },
  { date: "2025-02-13", calls: 45 },
  { date: "2025-02-15", calls: 55 },
  { date: "2025-02-17", calls: 50 },
  { date: "2025-02-19", calls: 65 },
  { date: "2025-02-21", calls: 0 },
  { date: "2025-02-23", calls: 0 },
  { date: "2025-02-25", calls: 0 },
  { date: "2025-02-27", calls: 5 },
  { date: "2025-03-01", calls: 8 },
  { date: "2025-03-03", calls: 3 },
  { date: "2025-03-05", calls: 2 },
];

export default function DashboardHome() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("email");
  const [apiError, setApiError] = useState("");
  const [apiUsageData, setApiUsageData] = useState([]);
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    company_name: "",
    company_domain: "",
    linkedinProfile: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [phoneEnrichMethod, setPhoneEnrichMethod] = useState("standard");
  const [isFetching, setIsFetching] = useState(true);
  const [recentFiles, setRecentFiles] = useState([]);
  const [lookupData, setLookupData] = useState([]);
  const [apiCallsData, setApiCallsData] = useState([]);

  const [recentLookups, setRecentLookups] = useState([]);

  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  const ref_token = localStorage.getItem("ref_token");
  const access_token = sessionStorage.getItem("access_token");
  console.log(ref_token, access_token);
  const local_user = JSON.parse(localStorage.getItem("userData"));
  console.log("local_user", local_user);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    if (isSubmitted) {
      validateField(name, value);
    }
  };

  const validateField = (name, value) => {
    const newErrors = { ...errors };

    switch (name) {
      case "first_name":
        if (!value.trim()) {
          newErrors.first_name = "First name is required for enrichment";
        } else {
          delete newErrors.first_name;
        }
        break;
      case "last_name":
        if (!value.trim()) {
          newErrors.last_name = "Last name is required for enrichment";
        } else {
          delete newErrors.last_name;
        }
        break;
      case "company_name":
      case "company_domain":
        if (
          (activeTab === "email" ||
            activeTab === "phone" ||
            activeTab === "both") &&
          !formData.company_name.trim() &&
          !formData.company_domain.trim()
        ) {
          newErrors.company =
            "At least company name or company domain is required for email enrichment";
        } else {
          delete newErrors.company;
        }
        break;
      case "linkedinProfile":
        if (
          activeTab === "phone" &&
          phoneEnrichMethod === "linkedin" &&
          !value.trim()
        ) {
          newErrors.linkedinProfile =
            "LinkedIn profile is required for phone enrichment";
        } else {
          delete newErrors.linkedinProfile;
        }
        break;
      default:
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateForm = () => {
    console.log("activeTab", activeTab, phoneEnrichMethod);
    console.log("formData", formData);
    const newErrors = {};

    if (activeTab === "phone") {
      // if (phoneEnrichMethod === "standard") {
        // if (!formData.linkedinProfile.trim() || !(formData.first_name.trim() && formData.last_name.trim())) {
        //   newErrors.linkedinProfile =
        //     "LinkedIn profile or other details are required for phone enrichment";
        // }
        if (
  !formData.linkedinProfile.trim() &&
  (!formData.first_name.trim() || !formData.last_name.trim() || !formData.company_domain.trim())
) {
  newErrors.linkedinProfile =
    "Either LinkedIn profile or first name, last name and company domain  are required for phone enrichment";
}

      // }
      // For phone with standard method, no validation needed
    } else {
      // For email and both
      if (!formData.first_name.trim()) {
        newErrors.first_name = "First name is required for enrichment";
      }

      if (!formData.last_name.trim()) {
        newErrors.last_name = "Last name is required for enrichment";
      }

      if (!formData.company_name.trim() && !formData.company_domain.trim()) {
        newErrors.company =
          "At least company name or company domain is required for enrichment";
      }

      if (activeTab === "both") {
        if (!formData.linkedinProfile.trim()) {
          newErrors.linkedinProfile =
            "LinkedIn profile is required for phone enrichment";
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const fetchEnrichedFiles = async () => {
    setIsFetching(true);
    try {
      const response = await fetch(`${baseUrl}/bulk-enrichment/`, {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("access_token")}`,
        },
      });

      if (!response.ok) throw new Error("Failed to fetch enriched files");
      const data = await response.json();
      console.log("Fetched Enriched Files:", data);
      setRecentFiles(data);
    } catch (error) {
      console.error("Error fetching enriched files:", error);
    } finally {
      setIsFetching(false);
    }
  };

  const handleSubmit = async (e, method = null) => {
    e.preventDefault();
    setIsSubmitted(true);

    if (activeTab === "phone" && method) {
      setPhoneEnrichMethod(method);
    }

    const isValid = validateForm();

    if (isValid) {
      setLoading(true);
      setApiError("");

      try {
        const token = sessionStorage.getItem("access_token");
        if (!token) throw new Error("Authentication required");

        const requestBody = {
          first_name: formData.first_name,
          last_name: formData.last_name,
          company_name: formData.company_name,
          company_domain: formData.company_domain,
          linkedin_profile: formData.linkedinProfile,
        };

        let endpoint = "";
        switch (activeTab) {
          case "email":
            endpoint = `${baseUrl}/enrich-all-tools/`;
            break;
          case "phone":
            endpoint = `${baseUrl}/phone-lookup/`;
            break;
          case "both":
            endpoint = `${baseUrl}/combined-lookup/`;
            break;
          default:
            throw new Error("Invalid search type");
        }
        console.log("endpoint ", endpoint);

        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(requestBody),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.detail || "Failed to enrich contact");
        }

        setFormData({
          first_name: "",
          last_name: "",
          company_name: "",
          company_domain: "",
          linkedinProfile: "",
        });
        setIsSubmitted(false);
        setErrors({});
        setApiError("");
      } catch (error) {
        console.error("API Error:", error);
        setApiError(error.message);
      } finally {
        setLoading(false);
      }
    }
  };

  const renderFormFields = () => {
    const fields = activeTab === "email" ? 4 : 4;
    const gridCols =
      activeTab === "email"
        ? "grid-cols-2 lg:grid-cols-4"
        : "grid-cols-2 lg:grid-cols-4";

    return (
      <div>
      <div className={`grid ${gridCols} gap-4`}>
        <div className="space-y-2">
          <Label
            htmlFor="first_name"
            className="flex items-center gap-2 text-sm font-medium"
          >
            <User size={16} className="text-muted-foreground" />
            First Name
          </Label>
          <Input
            id="first_name"
            name="first_name"
            value={formData.first_name}
            onChange={handleChange}
            className={errors.first_name ? "border-destructive" : ""}
            placeholder="John"
          />
          {errors.first_name && (
            <div className="text-sm text-red-500 flex items-center gap-1">
              <X size={14} /> {errors.first_name}
            </div>
          )}
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="last_name"
            className="flex items-center gap-2 text-sm font-medium"
          >
            <User size={16} className="text-muted-foreground" />
            Last Name
          </Label>
          <Input
            id="last_name"
            name="last_name"
            value={formData.last_name}
            onChange={handleChange}
            className={errors.last_name ? "border-destructive" : ""}
            placeholder="Doe"
          />
          {errors.last_name && (
            <div className="text-red-500 text-sm flex items-center gap-1">
              <X size={14} /> {errors.last_name}
            </div>
          )}
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="company_name"
            className="flex items-center gap-2 text-sm font-medium"
          >
            <Briefcase size={16} className="text-muted-foreground" />
            Company Name
          </Label>
          <Input
            id="company_name"
            name="company_name"
            value={formData.company_name}
            onChange={handleChange}
            className={errors.company ? "border-destructive" : ""}
            placeholder="Acme Corp"
          />
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="company_domain"
            className="flex items-center gap-2 text-sm font-medium"
          >
            <Briefcase size={16} className="text-muted-foreground" />
            Company Domain
          </Label>
          <Input
            id="company_domain"
            name="company_domain"
            value={formData.company_domain}
            onChange={handleChange}
            className={errors.company ? "border-destructive" : ""}
            placeholder="acme.com"
          />
          {errors.company && (
            <div className="text-red-500 text-sm flex items-center gap-1">
              <X size={14} /> At least company name or domain is required
            </div>
          )}
        </div>
      </div>
      <div className="flex flex-col space-y-2 mt-4 w-full justify-center items-center gap-2">
                {(activeTab === "phone" || activeTab === "both") && (
          <div className="flex flex-col space-y-2 w-full justify-center items-center">
            <div className="text-muted-foreground">- or -</div>
            <div className="space-y-2 w-full items-start">
            <Label
              htmlFor="linkedinProfile"
              className="flex items-center gap-2 text-sm font-medium"
            >
              <Linkedin size={16} className="text-muted-foreground" />
              LinkedIn Profile
            </Label>
            <Input
              id="linkedinProfile"
              name="linkedinProfile"
              value={formData.linkedinProfile}
              onChange={handleChange}
              className={errors.linkedinProfile ? "border-destructive" : ""}
              placeholder="https://linkedin.com/in/profile"
            />
            {errors.linkedinProfile && (
              <div className="text-red-500 text-sm flex items-center gap-1">
                <X size={14} /> {errors.linkedinProfile}
              </div>
            )}
            </div>
          </div>
        )}
      </div>
      </div>
    );
  };

  useEffect(() => {
    // Load data from localStorage on component mount
    // fetchApiUsage();
    fetchCalls();
    const savedLookups = localStorage.getItem("recentLookups");

    fetchEnrichedFiles();

    if (savedLookups) {
      const lookups = JSON.parse(savedLookups);
      // Take only the 2 most recent lookups for the dashboard
      setRecentLookups(lookups.slice(0, 2));
    }

    const fetchData = async () => {
      try {
        let endpoint;
        switch ("both") {
          case "email":
            endpoint = `${baseUrl}/recent-lookups/`;
            break;
          case "phone":
            endpoint = `${baseUrl}/phone-enrichment/list/`;
            break;
          case "both":
            endpoint = `${baseUrl}/combined-enrichment/list/`;
            break;
          default:
            endpoint = `${baseUrl}/recent-lookups/`;
        }

        const response = await fetch(endpoint, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${sessionStorage.getItem("access_token")}`,
          },
        });

        const data = await response.json();
        console.log("Fetched Lookups:", data);
        if (data?.results) {
          setLookupData(data.results);
        }
      } catch (error) {
        console.error("Error fetching lookups:", error);
      }
    };

    fetchData();
  }, []);

  const fetchCalls = async () => {
    try {
      const res = await fetch(`${baseUrl}/recent-api-requests/`, {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("access_token")}`,
        },
      });
      const data = await res.json();

      // format data
      const formatted = data.map((item) => ({
        date: new Date(item.created_at).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
        }),
        calls: item.stats.contacts || 0,
      }));

      setApiCallsData(formatted.reverse().slice(0, 15)); // latest 15
    } catch (err) {
      console.error("Failed to load API call stats", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/20 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-2">
            <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
              <Sparkles className="h-6 w-6 text-blue-600" />
            </div>
          </div>

          <h1 className="text-3xl font-bold text-gray-900">
            Lead Enrichment Platform
          </h1>
          <p className="text-gray-600">
            Ready to enrich some contacts with verified data?
          </p>
        </div>

        {/* Enrichment Form */}
        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
            <CardTitle className="text-xl font-semibold text-gray-800 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-blue-600" />
              Contact Enrichment
            </CardTitle>

            {apiError && (
              <Alert variant="destructive">
                <X className="h-4 w-4" />
                <AlertDescription>{apiError}</AlertDescription>
              </Alert>
            )}

            {/* Tab Selection */}
            <div className="flex flex-wrap gap-2 mt-4">
              {[
                {
                  id: "email",
                  label: "Work Email",
                  icon: Mail,
                  color: "text-[#2d327e]",
                },
                {
                  id: "phone",
                  label: "Phone Number",
                  icon: Phone,
                  color: "text-[#2d327e]",
                },
                {
                  id: "both",
                  label: "Email + Phone",
                  icon: Merge,
                  color: "text-[#2d327e]",
                },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;

                return (
                <Button
                  key={tab.id}
                  variant={isActive ? "default" : "outline"}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 ${
                    isActive ? "bg-white shadow-md" : "bg-gray-50"
                  }`}
                >
                  <Icon
                    size={16}
                    className={isActive ? tab.color : "text-gray-500"}
                  />
   

                  {tab.label}
                  {tab.id === "both" && (
                    <Sparkles className="h-4 w-4 text-yellow-500" />
                  )}
                </Button>
                );
              })}
            </div>
          </CardHeader>

          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6 border border-gray-100">
                {renderFormFields()}
              </div>

              <div className="flex justify-center">
                <Button
                  type="submit"
                  disabled={loading}
                  size="lg"
                  className="px-8 py-3 bg-gradient-to-r text-white from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Enriching Contact...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Enrich My Lead
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <FiFile className="h-6 w-6 text-white" />,
              title: "Enrich a Lead List",
              description:
                "Find emails and mobile numbers from CSV/Excel leads",
              href: "/dashboard/single-lookup",
              bgColor: "bg-gradient-to-r from-indigo-500 to-purple-600",
            },
            {
              icon: <FiCode className="h-6 w-6 text-white" />,
              title: "Use SmallBigLead API",
              description: "Integrate our API into your existing workflow",
              href: "/dashboard/api",
              bgColor: "bg-gradient-to-r from-rose-500 to-pink-600",
            },
            {
              icon: <FiDatabase className="h-6 w-6 text-white" />,
              title: "Connect Tools",
              description: "Sync contact data with your outbound stack",
              href: "/dashboard/integrations",
              bgColor: "bg-gradient-to-r from-teal-500 to-emerald-600",
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group"
              onClick={() => navigate(feature.href)}
            >
              <div className="p-6">
                <div className="flex flex-col justify-center items-center gap-4 mb-4">
                  <div
                    className={`p-3 rounded-xl ${feature.bgColor} group-hover:scale-105 transition-transform`}
                  >
                    {feature.icon}
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 group-hover:text-indigo-600 transition-colors">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-gray-600 text-sm mb-4">
                  {feature.description}
                </p>
                <div className="flex items-center justify-end text-indigo-600 font-medium text-sm group-hover:translate-x-1 transition-transform">
                  Get started <FiArrowRight className="ml-1" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Individual Lookups */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <FiUser className="text-indigo-600" />
                <h3 className="font-semibold text-gray-800">Recent Lookups</h3>
              </div>
              <button
                onClick={() => navigate("/dashboard/single-lookup")}
                className="text-sm text-indigo-600 hover:text-indigo-800 flex items-center gap-1 transition-colors"
              >
                View all <FiArrowRight size={14} />
              </button>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {lookupData.slice(0, 5).map((contact, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center pb-4 border-b border-gray-100 last:border-0 last:pb-0"
                  >
                    <div className="flex items-center gap-3">
                      {/* <div className="bg-blue-100 border-2 border-dashed rounded-xl w-10 h-10" /> */}
                      <div>
                        <p className="font-medium text-gray-900">
                          {contact.name || "Unnamed"}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {contact.company || "No company"}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          contact.email !== "Not found"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {contact.email !== "Not found" ? "Email" : "No Email"}
                      </span>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          contact.phone !== "Not found"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {contact.phone !== "Not found" ? "Phone" : "No Phone"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bulk Files */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <FiFileText className="text-indigo-600" />
                <h3 className="font-semibold text-gray-800">
                  Recent Bulk Files
                </h3>
              </div>
              <button
                onClick={() => navigate("/dashboard/file-enrichment")}
                className="text-sm text-indigo-600 hover:text-indigo-800 flex items-center gap-1 transition-colors"
              >
                View all <FiArrowRight size={14} />
              </button>
            </div>
            <div className="p-6">
              {isFetching ? (
                <div className="flex justify-center py-8">
                  <FiLoader className="animate-spin text-gray-400 text-2xl" />
                </div>
              ) : (
                <div className="space-y-4">
                  {recentFiles.slice(0, 5).map((file) => (
                    <div
                      key={file.id}
                      className="flex justify-between items-center pb-4 border-b border-gray-100 last:border-0 last:pb-0"
                    >
                      <div className="flex items-center gap-3 truncate">
                        <FiFile className="text-gray-400 flex-shrink-0" />
                        <span className="text-sm text-gray-800 truncate">
                          {file.file_name}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex flex-col items-end">
                          <div className="flex items-center gap-1">
                            <span className="text-xs font-medium text-gray-700">
                              {file.records?.split("/")[0] || "0"}
                            </span>
                            <span className="text-xs text-gray-400">of</span>
                            <span className="text-xs font-medium text-gray-900">
                              {file.records?.split("/")[1] || "0"}
                            </span>
                          </div>
                          {/* <div className="w-16 bg-gray-200 rounded-full h-1.5 mt-1">
                    <div 
                      className="bg-indigo-600 h-1.5 rounded-full" 
                      style={{ 
                        width: `${(parseInt(file.records?.split('/')[0]) / (parseInt(file.records?.split('/')[1]) * 100))}%` 
                      }} 
                    />
                  </div> */}
                        </div>
                        <button
                          onClick={() =>
                            navigate(`/dashboard/enrichment-details/${file.id}`)
                          }
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          <FiExternalLink className="text-gray-500" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* API Calls Chart */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <FiActivity className="text-indigo-600" />
                <h3 className="font-semibold text-gray-800">API Usage</h3>
              </div>
              <button
                onClick={() => navigate("/dashboard/api")}
                className="text-sm text-indigo-600 hover:text-indigo-800 flex items-center gap-1 transition-colors"
              >
                Details <FiArrowRight size={14} />
              </button>
            </div>
            <div className="p-6">
              <div className="h-64">
                {loading ? (
                  <div className="h-full flex items-center justify-center">
                    <FiLoader className="animate-spin text-gray-400 text-2xl" />
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={apiCallsData}>
                      <defs>
                        <linearGradient
                          id="colorBar"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#7C3AED"
                            stopOpacity={0.8}
                          />
                          <stop
                            offset="100%"
                            stopColor="#5B21B6"
                            stopOpacity={1}
                          />
                        </linearGradient>
                      </defs>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="#f0f0f0"
                      />
                      <XAxis
                        dataKey="date"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: "#6B7280" }}
                      />
                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: "#6B7280" }}
                      />
                      <Tooltip
                        contentStyle={{
                          borderRadius: "8px",
                          border: "1px solid #EDE9FE",
                          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                        }}
                      />
                      <Bar
                        dataKey="calls"
                        fill="url(#colorBar)"
                        radius={[4, 4, 0, 0]}
                        barSize={16}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>
              <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
                <div>
                  <p className="text-sm text-gray-500">Total Calls</p>
                  <p className="font-bold text-xl text-gray-900">
                    {apiCallsData.reduce((sum, item) => sum + item.calls, 0)}
                  </p>
                </div>
                <div className="flex items-center gap-2 bg-indigo-50 px-3 py-1 rounded-full">
                  <FiTrendingUp className="text-indigo-600" />
                  <span className="text-sm font-medium text-indigo-600">
                    +12.4%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
