"use client";

import { useState, useEffect } from "react";
import {
  User,
  Briefcase,
  Mail,
  Phone,
  Plus,
  X,
  Linkedin,
  ExternalLink,
  FileText,
  Sparkles,
  TrendingUp,
  Merge,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import Button2 from "../../components/ui/Button2";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/inputs";
import { Label } from "../../components/ui/label";
import { Alert, AlertDescription } from "../../components/ui/alert";
import { Badge } from "../../components/ui/badge";
import { Separator } from "../../components/ui/separator";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

export default function SingleLookup() {
  // Form state
  const [activeTab, setActiveTab] = useState("email");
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
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  console.log("Base URL:", baseUrl);

  // Lookup data state
  const [lookupData, setLookupData] = useState([]);
  const [nextPageUrl, setNextPageUrl] = useState(null);
  const [prevPageUrl, setPrevPageUrl] = useState(null);

  // Fetch recent lookups on component mount
  // useEffect(() => {
  //   fetchRecentLookups(),
  //   fetchCombinedLookups(),
  //   fetchPhoneLookups()
  // }, [])

  useEffect(() => {
    // const fetchData = async () => {
    //   try {
    //     let endpoint;
    //     switch (activeTab) {
    //       case "email":
    //         endpoint = `${baseUrl}/combined-enrichment/list/`;
    //         break;
    //       case "phone":
    //         endpoint = `${baseUrl}/combined-enrichment/list/`;
    //         break;
    //       case "both":
    //         endpoint = `${baseUrl}/combined-enrichment/list/`;
    //         break;
    //       default:
    //         endpoint = `${baseUrl}/combined-enrichment/list/`;
    //     }

    //     const response = await fetch(endpoint, {
    //       method: "GET",
    //       headers: {
    //         "Content-Type": "application/json",
    //         Authorization: `Bearer ${sessionStorage.getItem("access_token")}`,
    //       },
    //     });

    //     const data = await response.json();
    //     console.log("Fetched Lookups:", data);
    //     if (data?.results) {
    //       setLookupData(data.results);
    //     }
    //   } catch (error) {
    //     console.error("Error fetching lookups:", error);
    //   }
    // };

    // fetchData();
    refreshLookups();
  }, [activeTab]); // Refetch when active tab changes

  const refreshLookups = async (customUrl = null) => {
    try {
      // let endpoint;
      // switch (activeTab) {
      //   case "email":
      //     endpoint = `${baseUrl}/combined-enrichment/list/`;
      //     break;
      //   case "phone":
      //     endpoint = `${baseUrl}/combined-enrichment/list/`;
      //     break;
      //   case "both":
      //     endpoint = `${baseUrl}/combined-enrichment/list/`;
      //     break;
      //   default:
      //     endpoint = `${baseUrl}/combined-enrichment/list/`;
      // }
      let endpoint = customUrl ?? `${baseUrl}/combined-enrichment/list/`;
      console.log(endpoint);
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
              setNextPageUrl(data.next);
      setPrevPageUrl(data.previous);
        setLookupData(data.results);
      }
    } catch (error) {
      console.error("Error refreshing lookups:", error);
    }
  };

  // Form handlers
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
    console.log("activeTab", activeTab, phoneEnrichMethod);

    switch (name) {
      case "first_name":
      case "last_name":
      case "company_name":
      case "company_domain":
        if (activeTab === "phone") break; // Don't validate these for phone-only
        if (
          (activeTab === "email" || activeTab === "both") &&
          !formData[name].trim()
        ) {
          newErrors[name] = `${name.replace(
            "_",
            " "
          )} is required for enrichment`;
        } else {
          delete newErrors[name];
        }
        break;

      case "linkedinProfile":
        if (
          (activeTab === "phone" &&
            phoneEnrichMethod === "standard" &&
            !value.trim()) ||
          (activeTab === "both" && !value.trim())
        ) {
          newErrors.linkedinProfile =
            "LinkedIn profile is required for phone enrichment";
        } else {
          delete newErrors.linkedinProfile;
        }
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

        // Refresh recent lookups after successful submission

        // if (activeTab === "email") await fetchRecentLookups()
        // if (activeTab === "both") await fetchCombinedLookups()
        // if (activeTab === "phone") await fetchPhoneLookups()

        await refreshLookups();

        // Reset form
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
              <div className="text-red-500 text-sm flex items-center gap-1">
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
  // Render methods
  const renderEmailFields = () => (
    <div className="grid grid-cols-4 gap-4 mb-6">
      <div className="space-y-2">
        <label className="flex items-center text-sm font-medium">
          <User size={16} className="mr-2" />
          First Name
        </label>
        <input
          type="text"
          name="first_name"
          value={formData.first_name}
          onChange={handleChange}
          className={`w-full px-3 py-2 border ${
            errors.first_name ? "border-red-500" : "border-gray-300"
          } rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
        />
        {errors.first_name && (
          <div className="text-red-500 text-sm mt-1 flex items-center">
            <X size={16} className="mr-1" /> {errors.first_name}
          </div>
        )}
      </div>
      <div className="space-y-2">
        <label className="flex items-center text-sm font-medium">
          <User size={16} className="mr-2" />
          Last Name
        </label>
        <input
          type="text"
          name="last_name"
          value={formData.last_name}
          onChange={handleChange}
          className={`w-full px-3 py-2 border ${
            errors.last_name ? "border-red-500" : "border-gray-300"
          } rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
        />
        {errors.last_name && (
          <div className="text-red-500 text-sm mt-1 flex items-center">
            <X size={16} className="mr-1" /> {errors.last_name}
          </div>
        )}
      </div>
      <div className="space-y-2">
        <label className="flex items-center text-sm font-medium">
          <Briefcase size={16} className="mr-2" />
          Company name
        </label>
        <input
          type="text"
          name="company_name"
          value={formData.company_name}
          onChange={handleChange}
          className={`w-full px-3 py-2 border ${
            errors.company ? "border-red-500" : "border-gray-300"
          } rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
        />
      </div>
      <div className="space-y-2">
        <label className="flex items-center text-sm font-medium">
          <Briefcase size={16} className="mr-2" />
          Company domain
        </label>
        <input
          type="text"
          name="company_domain"
          value={formData.company_domain}
          onChange={handleChange}
          className={`w-full px-3 py-2 border ${
            errors.company ? "border-red-500" : "border-gray-300"
          } rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
        />
        {errors.company && (
          <div className="text-red-500 text-sm mt-1 flex items-center">
            <X size={20} className="mr-1" /> At least company name or company
            domain is required
          </div>
        )}
      </div>
    </div>
  );

  const renderPhoneFields = () => (
    <>
      {/* LinkedIn Profile - recommended and on its own row */}
      <div className="mb-3">
        <label className="flex items-center text-sm font-medium">
          <Linkedin size={16} className="mr-2" />
          LinkedIn Profile
          <span className="ml-2 text-xs text-blue-500 font-semibold bg-blue-100 px-2 py-0.5 rounded-full">
            Recommended
          </span>
        </label>
        <input
          type="text"
          name="linkedinProfile"
          value={formData.linkedinProfile}
          onChange={handleChange}
          className={`w-full px-3 mt-1 py-2 border ${
            errors.linkedinProfile ? "border-red-500" : "border-gray-300"
          } rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
        />
        {errors.linkedinProfile && (
          <div className="text-red-500 text-sm mt-1 flex items-center">
            <X size={16} className="mr-1" /> {errors.linkedinProfile}
          </div>
        )}
      </div>
      <div className="mb-3 flex justify-center items-center gap-2 ">
        (or/and)
      </div>

      {/* Other fields in grid layout */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="space-y-2">
          <label className="flex items-center text-sm font-medium">
            <User size={16} className="mr-2" />
            First Name
          </label>
          <input
            type="text"
            name="first_name"
            value={formData.first_name}
            onChange={handleChange}
            className={`w-full px-3 py-2 border ${
              errors.first_name ? "border-red-500" : "border-gray-300"
            } rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
          />
          {errors.first_name && (
            <div className="text-red-500 text-sm mt-1 flex items-center">
              <X size={16} className="mr-1" /> {errors.first_name}
            </div>
          )}
        </div>

        <div className="space-y-2">
          <label className="flex items-center text-sm font-medium">
            <User size={16} className="mr-2" />
            Last Name
          </label>
          <input
            type="text"
            name="last_name"
            value={formData.last_name}
            onChange={handleChange}
            className={`w-full px-3 py-2 border ${
              errors.last_name ? "border-red-500" : "border-gray-300"
            } rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
          />
          {errors.last_name && (
            <div className="text-red-500 text-sm mt-1 flex items-center">
              <X size={16} className="mr-1" /> {errors.last_name}
            </div>
          )}
        </div>

        <div className="space-y-2">
          <label className="flex items-center text-sm font-medium">
            <Briefcase size={16} className="mr-2" />
            Company Name
          </label>
          <input
            type="text"
            name="company_name"
            value={formData.company_name}
            onChange={handleChange}
            className={`w-full px-2 py-2 border ${
              errors.company ? "border-red-500" : "border-gray-300"
            } rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
          />
        </div>

        {/* <div className="flex items-center pt-8 text-sm text-gray-500 font-medium">
    (or/and)
  </div>  */}

        <div className="space-y-2">
          <label className="flex items-center text-sm font-medium">
            <Briefcase size={16} className="mr-2" />
            Company Domain
          </label>
          <input
            type="text"
            name="company_domain"
            value={formData.company_domain}
            onChange={handleChange}
            className={`w-full px-2 py-2 border ${
              errors.company ? "border-red-500" : "border-gray-300"
            } rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
          />
        </div>
      </div>
    </>
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Single Lookup</h1>

      {/* Enrich Form Section */}
      {/* <div className="bg-white border border-gray-600 rounded-lg shadow-sm mb-6 overflow-hidden">
        <div className="p-6 bg-gray-50">
          <h2 className="text-xl font-medium mb-4">
            Hi Saikat, any contact to enrich today?
          </h2>

          {apiError && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md flex items-center">
              <X size={20} className="mr-2" />
              {apiError}
            </div>
          )}

          <div className="flex gap-4 mb-6">
            <div className="w-full">
              <div className="flex">
                <button
                  onClick={() => setActiveTab("email")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-l-md border ${
                    activeTab === "email"
                      ? "bg-white border-gray-300"
                      : "bg-gray-100 border-gray-200"
                  }`}
                >
                  <Mail size={16} className="text-blue-500" />
                  <span>Work email</span>
                </button>
                <button
                  onClick={() => setActiveTab("phone")}
                  className={`flex items-center gap-2 px-4 py-2 border-t border-b ${
                    activeTab === "phone"
                      ? "bg-white border-gray-300"
                      : "bg-gray-100 border-gray-200"
                  }`}
                >
                  <Phone size={16} className="text-red-500" />
                  <span>Phone number</span>
                </button>
                <button
                  onClick={() => setActiveTab("both")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-r-md border ${
                    activeTab === "both"
                      ? "bg-white border-gray-300"
                      : "bg-gray-100 border-gray-200"
                  }`}
                >
                  <Mail size={16} className="text-blue-500" />
                  <span>Work email</span>
                  <Plus size={14} />
                  <Phone size={16} className="text-red-500" />
                  <span>Phone number</span>
                </button>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            {activeTab === "email" && renderEmailFields()}
            {activeTab === "phone" && renderPhoneFields()}
            {activeTab === "both" && <>{renderPhoneFields()}</>}

            <div className="mb-6">
              <button
                type="submit"
                disabled={loading}
                className={`px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 border border-gray-300 rounded-md ${
                  loading ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {loading ? "Enriching..." : "Enrich my lead"}
              </button>
            </div>
          </form>
        </div>
      </div> */}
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

        <CardContent className="p-3">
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

      {/* Recent Lookups Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mt-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">
            Recent Lookups
          </h2>
          {/* <button 
      className="text-sm text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
      
    >
      View All
      <ExternalLink className="w-4 h-4" />
    </button> */}
        </div>

        <div className="border rounded-lg overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Name
                  </th>
                  {/* {activeTab !== "phone" && ( */}
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Email
                  </th>
                  {/* )} */}
                  {/* {activeTab !== "email" && ( */}
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Phone
                  </th>
                  {/* )} */}
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Company
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Domain
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    LinkedIn
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {lookupData.length > 0 ? (
                  lookupData
                    // .filter((item) => {
                    //   if (activeTab === "email") return item.email;
                    //   if (activeTab === "phone") return item.phone;
                    //   return true;
                    // })
                    .map((item, index) => (
                      <tr
                        key={index}
                        className="hover:bg-gray-50 transition-colors cursor-pointer"
                      >
                        <td className="px-4 py-3 text-sm font-medium text-gray-900">
                          {/* {item.name || "Not found"} */}
                          {item.name !== "" ? (
                            <p>{item.name}</p>
                          ) : (
                            <span className="text-gray-400">Not found</span>
                          )}
                        </td>
                        {/* {activeTab !== "phone" && ( */}
                        <td className="px-4 py-3 text-sm text-gray-600">
                          {item.email !== "Not found" ? (
                            <p>{item.email}</p>
                          ) : (
                            <span className="text-gray-400">Not found</span>
                          )}
                        </td>
                        {/* )} */}
                        {/* {activeTab !== "email" && ( */}
                        <td className="px-4 py-3 text-sm text-gray-600">
                          {item.phone !== "Not found" ? (
                            <p>{item.phone}</p>
                          ) : (
                            <span className="text-gray-400">Not found</span>
                          )}
                        </td>
                        {/* )} */}
                        <td className="px-4 py-3 text-sm text-gray-600">
                          {item.company !== "" ? (
                            <p>{item.company}</p>
                          ) : (
                            <span className="text-gray-400">Not found</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">
                          {item.company_domain !== "Not found" ? (
                            <a
                              href={item.company_domain}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-indigo-600 hover:underline flex items-center gap-1"
                            >
                              {item.company_domain}
                            </a>
                          ) : (
                            <span className="text-gray-400">Not found</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">
                          {item.linkedin_profile !== "Not found" ? (
                            <a
                              href={item.linkedin_profile}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-indigo-600 hover:underline flex items-center gap-1"
                            >
                              <Linkedin className="w-4 h-4" />
                              <span>Profile</span>
                            </a>
                          ) : (
                            <span className="text-gray-400">Not found</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500">
                          {new Date(item.date).toLocaleDateString("en-GB", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </td>
                      </tr>
                    ))
                ) : (
                  <tr>
                    <td
                      className="px-4 py-6 text-center text-gray-500"
                      colSpan="7"
                    >
                      <div className="flex flex-col items-center justify-center space-y-2">
                        <FileText className="w-8 h-8 text-gray-400" />
                        <p className="text-sm">No recent lookups found</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: "1rem",
              }}
            >
              <Button2
                onClick={() => prevPageUrl && refreshLookups(prevPageUrl)}
                disabled={!prevPageUrl}
              >
                Previous
              </Button2>

              <Button2
                onClick={() => nextPageUrl && refreshLookups(nextPageUrl)}
                disabled={!nextPageUrl}
              >
                Next
              </Button2>
            </div>
      </div>
    </div>
  );
}
