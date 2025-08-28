"use client"

import { PieChart, Pie, Cell } from "recharts"
import {
  Download,
  Info,
  Mail,
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  Building2,
  Workflow,
  ExternalLink,
  File,
} from "lucide-react"
import WorkflowModal from "../../components/WorkFlowModal"
import React from "react"

export default function BulkUpload() {
  const [isWorkflowModalOpen, setIsWorkflowModalOpen] = React.useState(false)

  // Pie chart data
  const pieData = [
    { name: "Remaining", value: 70 },
    { name: "Success", value: 15 },
    { name: "Failed", value: 10 },
    { name: "Processing", value: 5 },
  ]

  const COLORS = ["#f3f4f6", "#22c55e", "#ef4444", "#f59e0b"]

  // Sample contacts data
  const contacts = [
    {
      id: 0,
      name: "Mruthyunjay Naidu",
      company: "Eez",
      email: "mruthyunjay@eezfusion.com",
      qualification: "Catch all not safe",
      credits: 0,
    },
    {
      id: 1,
      name: "Vaishali Gupta",
      company: "Bella Vita",
      email: "Not found",
      qualification: "-",
      credits: 0,
    },
    {
      id: 2,
      name: "Chiquita Gulati",
      company: "Fasohion Restaurants",
      email: "Not found",
      qualification: "-",
      credits: 0,
    },
    {
      id: 3,
      name: "Nitin Rana",
      company: "Burger Singh",
      email: "Not found",
      qualification: "-",
      credits: 0,
    },
    {
      id: 4,
      name: "Navneet Gill",
      company: "Baked by Nin",
      email: "Not found",
      qualification: "-",
      credits: 0,
    },
    {
      id: 5,
      name: "Abhishek Soin",
      company: "Inspre",
      email: "asoin@insprebrands.com",
      qualification: "Catch all not safe",
      credits: 0,
    },
  ]
  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <FileText className="w-8 h-8 text-[#2d327e]" />
        <div className="flex-1">
          <h1 className="text-xl font-medium text-gray-900">
            [Internal] [NB][QSR][Jan][Exact Job titles_targeting to be discussed] - Data Sheet - People
          </h1>
          <p className="text-sm text-gray-500">06/02/2025 - 15:46</p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        {/* Results Section */}
        <div className="border rounded-lg p-4">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-[#2d327e]" />
            <h2 className="font-medium">Results</h2>
          </div>

          <div className="flex items-center gap-2 mb-4">
            <Mail className="w-4 h-4 text-blue-500" />
            <span className="text-sm">Email enrichment</span>
            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded">4%</span>
          </div>

          <div className="flex items-center gap-4 text-sm mb-4">
            <div className="flex items-center gap-1">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>15</span>
            </div>
            <div className="flex items-center gap-1">
              <XCircle className="w-4 h-4 text-red-500" />
              <span>10</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4 text-orange-500" />
              <span>5</span>
            </div>
          </div>

          <div className="w-48 h-48 mx-auto">
            <PieChart width={200} height={200}>
              <Pie data={pieData} radius={60} paddingAngle={0} dataKey="value">
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
            </PieChart>
          </div>
        </div>

        {/* Download Section */}
        <div className="border rounded-lg p-4">
          <div className="flex items-center gap-2 mb-4">
            <Download className="w-5 h-5 text-[#2d327e]" />
            <h2 className="font-medium">Available files (2)</h2>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm text-[#2d327e]">
              <File className="w-4 h-4" />
              <span className="flex-1">
                [Internal] [NB][QSR][Jan][Exact Job titles_targeting to be discussed] - Data Sheet - People -
                06.01.25_10.25.csv
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-[#2d327e]">
              <File className="w-4 h-4" />
              <span className="flex-1">
                [Internal] [NB][QSR][Jan][Exact Job titles_targeting to be discussed] - Data Sheet
              </span>
            </div>
          </div>

          <button className="mt-4 px-4 py-2 border rounded-md text-sm hover:bg-gray-50">Custom export</button>
        </div>

        {/* Information Section */}
        <div className="border rounded-lg p-4">
          <div className="flex items-center gap-2 mb-4">
            <Info className="w-5 h-5 text-[#2d327e]" />
            <h2 className="font-medium">Information</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Credits charged: 15</span>
            </div>

            <div>
  

              {/* <div className="text-sm">
                <div className="font-medium mb-2">Steps:</div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    <span>Email enrichment</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    <span>Email qualification</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    <span>Catch all verification</span>
                  </div>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </div>

      {/* Push Contacts Section */}
      {/* <div className="border rounded-lg p-4 mb-8">
        <h2 className="flex items-center gap-2 text-sm font-medium mb-4">
          <Workflow className="w-4 h-4" />
          Push contacts to your favorite tool
        </h2>
        <div className="flex gap-4">
          <button className="px-4 py-2 border rounded-md text-sm hover:bg-gray-50 flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-blue-500" />
            Instantly
          </button>
          <button className="px-4 py-2 border rounded-md text-sm hover:bg-gray-50 flex items-center gap-2">
            <span className="w-5 h-5 rounded bg-purple-500" />
            SmartLead
          </button>
        </div>
      </div> */}

      {/* Contacts Table */}
      <div>
        <h2 className="flex items-center gap-2 font-medium mb-4">
          <Building2 className="w-5 h-5" />
          Contacts (355)
        </h2>
        <div className="border rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr className="text-left text-sm">
                <th className="py-3 px-4 font-medium text-gray-600 w-12">#</th>
                <th className="py-3 px-4 font-medium text-gray-600">Full name</th>
                <th className="py-3 px-4 font-medium text-gray-600">Company</th>
                <th className="py-3 px-4 font-medium text-gray-600">Email address</th>
                <th className="py-3 px-4 font-medium text-gray-600">Email qualification</th>
                <th className="py-3 px-4 font-medium text-gray-600">Credits charged</th>
                <th className="py-3 px-4 font-medium text-gray-600">Workflow details</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((contact) => (
                <tr key={contact.id} className="border-t">
                  <td className="py-3 px-4 text-sm">{contact.id}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{contact.name}</span>
                      <ExternalLink className="w-4 h-4 text-blue-500" />
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm">{contact.company}</td>
                  <td className="py-3 px-4 text-sm">
                    {contact.email === "Not found" ? (
                      <div className="flex items-center gap-1 text-gray-500">
                        <XCircle className="w-4 h-4" />
                        Not found
                      </div>
                    ) : (
                      contact.email
                    )}
                  </td>
                  <td className="py-3 px-4 text-sm text-red-500">{contact.qualification}</td>
                  <td className="py-3 px-4 text-sm">{contact.credits}</td>
                  <td className="py-3 px-4">
                    <button
                      className="text-sm text-[#2d327e] hover:underline"
                      onClick={() => setIsWorkflowModalOpen(true)}
                    >
                      See Workflow
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <WorkflowModal isOpen={isWorkflowModalOpen} onClose={() => setIsWorkflowModalOpen(false)} />
    </div>
  )
}

