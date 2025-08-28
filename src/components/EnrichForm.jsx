"use client"

import { useState } from "react"
import { User, Briefcase, Mail, Phone, Plus, X, Linkedin } from "lucide-react"

export default function EnrichForm({ onSubmitData }) {
  const [activeTab, setActiveTab] = useState("email")
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    company_name: "",
    company_domain: "",
    linkedinProfile: ""
  })
  const [errors, setErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [phoneEnrichMethod, setPhoneEnrichMethod] = useState("standard") // "standard" or "linkedin"
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState("")

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
    
    // Clear errors when user types
    if (isSubmitted) {
      validateField(name, value)
    }
  }
  const baseUrl = import.meta.env.VITE_API_BASE_URL;

  const validateField = (name, value) => {
    const newErrors = { ...errors }
    
    switch (name) {
      case "first_name":
        if (!value.trim()) {
          newErrors.first_name = "First name is required for enrichment"
        } else {
          delete newErrors.first_name
        }
        break
      case "last_name":
        if (!value.trim()) {
          newErrors.last_name = "Last name is required for enrichment"
        } else {
          delete newErrors.last_name
        }
        break
      case "company_name":
      case "company_domain":
        if ((activeTab === "email" || activeTab === "phone" || activeTab === "both") && !formData.company_name.trim() && !formData.company_domain.trim()) {
          newErrors.company = "At least company name or company domain is required for email enrichment"
        } else {
          delete newErrors.company
        }
        break
      case "linkedinProfile":
        if (activeTab === "phone" && phoneEnrichMethod === "linkedin" && !value.trim()) {
          newErrors.linkedinProfile = "LinkedIn profile is required for phone enrichment"
        } else {
          delete newErrors.linkedinProfile
        }
        break
      default:
        break
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (activeTab === "phone" && phoneEnrichMethod === "linkedin") {
      // LinkedIn validation for phone tab
      if (!formData.linkedinProfile.trim()) {
        newErrors.linkedinProfile = "LinkedIn profile is required for phone enrichment"
      }
    } else {
      // Standard validation for all tabs
      if (!formData.first_name.trim()) {
        newErrors.first_name = "First name is required for enrichment"
      }
      
      if (!formData.last_name.trim()) {
        newErrors.last_name = "Last name is required for enrichment"
      }
      
      // Tab-specific validations
      if (activeTab === "email" || activeTab === "both" || (activeTab === "phone" && phoneEnrichMethod === "standard")) {
        if (!formData.company_name.trim() && !formData.company_domain.trim()) {
          newErrors.company = "At least company name or company domain is required for email enrichment"
        }
      }
      
      if (activeTab === "both") {
        if (!formData.linkedinProfile.trim()) {
          newErrors.linkedinProfile = "LinkedIn profile is required for phone enrichment"
        }
      }
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e, method = null) => {
    e.preventDefault()
    setIsSubmitted(true)
    
    if (activeTab === "phone" && method) {
      setPhoneEnrichMethod(method)
    }
    
    const isValid = validateForm()
    
    if (isValid) {
      setLoading(true)
      setApiError("")
      
      try {
        const token = sessionStorage.getItem("access_token")
        if (!token) throw new Error("Authentication required")

        // Prepare request body based on active tab
        const requestBody = {
          first_name: formData.first_name,
          last_name: formData.last_name,
          company_name: formData.company_name,
          company_domain: formData.company_domain,
          linkedin_profile: formData.linkedinProfile
        }
        console.log(requestBody);

        // Determine API endpoint based on active tab
        let endpoint = ""
        switch (activeTab) {
          case "email":
            endpoint = `${baseUrl}/enrich-all-tools/`
            break
          case "phone":
            endpoint = `${baseUrl}/phone-lookup/`
            break
          case "both":
            endpoint = `${baseUrl}/combined-lookup/`
            break
          default:
            throw new Error("Invalid search type")
        }

        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
            // "x-api-key": "sbg_f4f5b3d5e6f7g8h9i0j1k2l3m4n5o6p7"
          },
          body: JSON.stringify(requestBody)
        })

        const data = await response.json()
        console.log(data);
        
        if (!response.ok) {
          throw new Error(data.detail || "Failed to enrich contact")
        }

        // Create submission data with API response
        const submissionData = {
          ...formData,
          activeTab,
          phoneEnrichMethod,
          date: new Date().toLocaleString(),
          email: data.email || null,
          phone: data.phone || null
        }
        
        // Pass the data to the parent component
        if (onSubmitData) {
          onSubmitData(submissionData)
        }
        
        // Reset form after submission
        setFormData({
          first_name: "",
          last_name: "",
          company_name: "",
          company_domain: "",
          linkedinProfile: ""
        })
        setIsSubmitted(false)
        setErrors({})
        setApiError("")
      } catch (error) {
        console.error("API Error:", error)
        setApiError(error.message)
      } finally {
        setLoading(false)
      }
    }
  }

  const renderEmailFields = () => (
    <>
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
              className={`w-full px-3 py-2 border ${errors.first_name ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            />
            {errors.first_name && phoneEnrichMethod === "standard" && (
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
              className={`w-full px-3 py-2 border ${errors.last_name ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            />
            {errors.last_name && phoneEnrichMethod === "standard" && (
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
          className={`w-full px-3 py-2 border ${errors.company ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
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
          className={`w-full px-3 py-2 border ${errors.company ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
        />
        {errors.company && (
          <div className="text-red-500 text-sm mt-1 flex items-center">
            <X size={20} className="mr-1" /> At least company name or company domain is required for email enrichment
          </div>
        )}
      </div>
            
      <div className="mb-6">
          <button 
            onClick={(e) => handleSubmit(e, "standard")}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 border border-gray-300 rounded-md"
          >
            Enrich my lead
          </button>
        </div>
    </>
  )

  const renderPhoneFields = () => (
    <>
      <div className="col-span-4">
        {/* Standard phone enrichment section */}
        <div className="grid grid-cols-5 gap-4 mb-6">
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
              className={`w-full px-3 py-2 border ${errors.first_name ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            />
            {errors.first_name && phoneEnrichMethod === "standard" && (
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
              className={`w-full px-3 py-2 border ${errors.last_name ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            />
            {errors.last_name && phoneEnrichMethod === "standard" && (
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
              className={`w-full px-3 py-2 border ${errors.company ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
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
              className={`w-full px-3 py-2 border ${errors.company ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            />
          </div>
          <div className="space-y-2">
            <label className="flex items-center text-sm font-medium">
              <Briefcase size={16} className="mr-2" />
              LinkedIn profile
            </label>
            <input
              type="text"
              name="linkedinProfile"
              value={formData.linkedinProfile}
              onChange={handleChange}
              className={`w-full px-3 py-2 border ${errors.linkedinProfile ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            />
          </div>
        </div>
        
        {/* {errors.company && phoneEnrichMethod === "standard" && (
          <div className="text-red-500 text-sm mb-4 flex items-center">
            <X size={16} className="mr-1" /> At least company name or company domain is required for email enrichment
          </div>
        )} */}
        
        <div className="mb-6">
          <button 
            onClick={(e) => handleSubmit(e, "standard")}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 border border-gray-300 rounded-md"
          >
            Enrich my lead
          </button>
        </div>
        
        {/* Divider */}
        {/* <div className="flex items-center mb-6">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="mx-4 text-gray-500">or</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div> */}
        
        {/* LinkedIn option */}
        {/* <div className="mb-6">
          <div className="space-y-2 max-w-md mx-auto">
            <label className="flex items-center text-sm font-medium">
              <Linkedin size={16} className="mr-2" />
              LinkedIn profile
            </label>
            <input
              type="text"
              name="linkedinProfile"
              value={formData.linkedinProfile}
              onChange={handleChange}
              className={`w-full px-3 py-2 border ${errors.linkedinProfile ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            />
            {errors.linkedinProfile && phoneEnrichMethod === "linkedin" && (
              <div className="text-red-500 text-sm mt-1 flex items-center">
                <X size={16} className="mr-1" /> {errors.linkedinProfile}
              </div>
            )}
          </div>
          
          <div className="mt-4 text-center">
            <button 
              onClick={(e) => handleSubmit(e, "linkedin")}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 border border-gray-300 rounded-md"
            >
              Enrich my lead
            </button>
          </div>
        </div> */}
      </div>
    </>
  )

  const renderBothFields = () => (
    <>
      <div className="col-span-4">
        {/* Standard phone enrichment section */}
        <div className="grid grid-cols-5 gap-4 mb-6">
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
              className={`w-full px-3 py-2 border ${errors.first_name ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            />
            {errors.first_name && phoneEnrichMethod === "standard" && (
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
              className={`w-full px-3 py-2 border ${errors.last_name ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            />
            {errors.last_name && phoneEnrichMethod === "standard" && (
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
              className={`w-full px-3 py-2 border ${errors.company ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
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
              className={`w-full px-3 py-2 border ${errors.company ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            />
          </div>
          <div className="space-y-2">
            <label className="flex items-center text-sm font-medium">
              <Briefcase size={16} className="mr-2" />
              LinkedIn profile
            </label>
            <input
              type="text"
              name="linkedinProfile"
              value={formData.linkedinProfile}
              onChange={handleChange}
              className={`w-full px-3 py-2 border ${errors.linkedinProfile ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            />
          </div>
        </div>
        
        {/* {errors.company && phoneEnrichMethod === "standard" && (
          <div className="text-red-500 text-sm mb-4 flex items-center">
            <X size={16} className="mr-1" /> At least company name or company domain is required for email enrichment
          </div>
        )} */}
        
        <div className="mb-6">
          <button 
            onClick={(e) => handleSubmit(e, "standard")}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 border border-gray-300 rounded-md"
          >
            Enrich my lead
          </button>
        </div>
        
        {/* Divider */}
        {/* <div className="flex items-center mb-6">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="mx-4 text-gray-500">or</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div> */}
        
        {/* LinkedIn option */}
        {/* <div className="mb-6">
          <div className="space-y-2 max-w-md mx-auto">
            <label className="flex items-center text-sm font-medium">
              <Linkedin size={16} className="mr-2" />
              LinkedIn profile
            </label>
            <input
              type="text"
              name="linkedinProfile"
              value={formData.linkedinProfile}
              onChange={handleChange}
              className={`w-full px-3 py-2 border ${errors.linkedinProfile ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            />
            {errors.linkedinProfile && phoneEnrichMethod === "linkedin" && (
              <div className="text-red-500 text-sm mt-1 flex items-center">
                <X size={16} className="mr-1" /> {errors.linkedinProfile}
              </div>
            )}
          </div>
          
          <div className="mt-4 text-center">
            <button 
              onClick={(e) => handleSubmit(e, "linkedin")}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 border border-gray-300 rounded-md"
            >
              Enrich my lead
            </button>
          </div>
        </div> */}
      </div>
    </>
  )

  return (
    <div className="bg-white border border-gray-600 rounded-lg shadow-sm mb-6 overflow-hidden">
      <div className="p-6 bg-gray-50">
        <h2 className="text-xl font-medium mb-4">Hi Saikat, any contact to enrich today?</h2>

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
                  activeTab === "email" ? "bg-white border-gray-300" : "bg-gray-100 border-gray-200"
                }`}
              >
                <Mail size={16} className="text-blue-500" />
                <span>Work email</span>
              </button>
              <button
                onClick={() => setActiveTab("phone")}
                className={`flex items-center gap-2 px-4 py-2 border-t border-b ${
                  activeTab === "phone" ? "bg-white border-gray-300" : "bg-gray-100 border-gray-200"
                }`}
              >
                <Phone size={16} className="text-red-500" />
                <span>Phone number</span>
              </button>
              <button
                onClick={() => setActiveTab("both")}
                className={`flex items-center gap-2 px-4 py-2 rounded-r-md border ${
                  activeTab === "both" ? "bg-white border-gray-300" : "bg-gray-100 border-gray-200"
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
          {activeTab !== "phone" ? (
            <div className="grid grid-cols-4 gap-4 mb-6">
              {/* <div className="space-y-2">
                <label className="flex items-center text-sm font-medium">
                  <User size={16} className="mr-2" />
                  First Name
                </label>
                <input
                  type="text"
                  name="first_name"
                  value={formData.first_name}
                  onChange={handleChange}
                  className={`w-full px-3 py-2 border ${errors.first_name ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                />
                {errors.first_name && (
                  <div className="text-red-500 text-sm mt-1 flex items-center">
                    <X size={16} className="mr-1" /> {errors.first_name}
                  </div>
                )}
              </div> */}
              {/* <div className="space-y-2">
                <label className="flex items-center text-sm font-medium">
                  <User size={16} className="mr-2" />
                  Last Name
                </label>
                <input
                  type="text"
                  name="last_name"
                  value={formData.last_name}
                  onChange={handleChange}
                  className={`w-full px-3 py-2 border ${errors.last_name ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                />
                {errors.last_name && (
                  <div className="text-red-500 text-sm mt-1 flex items-center">
                    <X size={16} className="mr-1" /> {errors.last_name}
                  </div>
                )}
              </div> */}
              
              {activeTab === "email" && renderEmailFields()}
              {activeTab === "both" && renderBothFields()}
            </div>
          ) : (
            renderPhoneFields()
          )}

          {/* {activeTab !== "phone" && (
            <button 
              type="submit"
              disabled={loading}
              className={`px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 border border-gray-300 rounded-md ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {loading ? 'Enriching...' : 'Enrich my lead'}
            </button>
          )} */}
        </form>
      </div>
    </div>
  )
}
