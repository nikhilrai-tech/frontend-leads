import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { Download } from "lucide-react";
import { Card } from "@material-tailwind/react";
import Button from "../../components/ui/Button2";

const FileDetails = () => {
  const { id } = useParams();
  const token = sessionStorage.getItem("access_token");

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showWorkflowModal, setShowWorkflowModal] = useState(false);
  const [workflowData, setWorkflowData] = useState([]);
  const [enrichType, setEnrichType] = useState(null);
  const [selectedFileId, setSelectedFileId] = useState(null);
  const [workflowLoading, setWorkflowLoading] = useState(false);

  const fetchDetails = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/bulk-enrichment/${id}/`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      console.log("File details:", response.data);
      setData(response.data);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const fetchWorkflow = async (fileId, rowIndex = 0) => {
    setWorkflowLoading(true);
    try {
      const response = await axios.get(
        `${
          import.meta.env.VITE_API_BASE_URL
        }/email-enrichment-status/?file_id=${fileId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const workflow = response.data?.results?.[rowIndex]?.workflow || [];
      console.log("Workflow:", workflow);
      console.log("enrich type:", response.data?.enrichment_type);
      setEnrichType(response.data?.enrichment_type);
      setWorkflowData(workflow);
      setShowWorkflowModal(true);
    } catch (err) {
      console.error("Workflow fetch failed:", err);
    } finally {
      setWorkflowLoading(false);
    }
  };

  const handleDownload = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/bulk-enrichment/${id}/download/`,
        {
          headers: { Authorization: `Bearer ${token}` },
          responseType: "blob",
        }
      );
      const filename =
        response.headers["content-disposition"]?.match(
          /filename="(.+)"/
        )?.[1] || `enrichment_${id}.csv`;
      const url = window.URL.createObjectURL(
        new Blob([response.data], { type: "text/csv" })
      );
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Download failed:", err);
      setError("Failed to download CSV file");
    }
  };

  useEffect(() => {
    fetchDetails();
  }, [id]);

  if (loading) return <div className="p-6">Loading...</div>;
  if (error) return <div className="p-6 text-red-600">Error: {error}</div>;
  if (!data) return null;

  const {
    bulk_enrichment: {
      file_name,
      created_at,
      contacts = 0,
      credits = 0,
      email_discovery = 0,
    } = {},
    simplified_results = [],
    results = [],
  } = data;

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">{file_name || "Untitled File"}</h1>
      <p className="text-sm mb-2">
        Uploaded:{" "}
        {created_at ? new Date(created_at).toLocaleString() : "Not available"}
      </p>

      <Button
      className="px-4 py-1 gap-2 flex items-center text-white rounded hover:bg-blue-600"
           onClick={handleDownload}
      >
                <Download className="w-4 h-4" />
        Export Results
      </Button>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
        {/* <div className="p-4 border rounded text-center">
          <p className="text-gray-500">Contacts</p>
          <p className="text-2xl font-semibold">{contacts}</p>
        </div>
        <div className="p-4 border rounded text-center">
          <p className="text-gray-500">Credits</p>
          <p className="text-2xl font-semibold">{credits}</p>
        </div>
        <div className="p-4 border rounded text-center">
          <p className="text-gray-500">Email discovery</p>
          <p className="text-2xl font-semibold">{email_discovery}</p>
        </div> */}
        <Card className="p-4 rounded text-center">
       <p className="text-gray-500">Contacts</p>
          <p className="text-2xl font-semibold">{contacts}</p>
        </Card>
                <Card className="p-4 rounded text-center">
          <p className="text-gray-500">Credits</p>
          <p className="text-2xl font-semibold">{credits}</p>
        </Card>
                <Card className="p-4 rounded text-center">
          <p className="text-gray-500">Email discovery</p>
          <p className="text-2xl font-semibold">{email_discovery}</p>
        </Card>
      </div>

      <table className="w-full border rounded overflow-hidden">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-2 text-left">Name</th>
            <th className="px-4 py-2 text-left">Company</th>
            <th className="px-4 py-2 text-left">Email</th>
            <th className="px-4 py-2 text-left">Workflow</th>
          </tr>
        </thead>
        <tbody>
          {simplified_results.map((contact, index) => (
            <tr key={index} className="border-t">
              <td className="px-4 py-2">{contact.name || "-"}</td>
              <td className="px-4 py-2">{contact.company || "-"}</td>
              <td className="px-4 py-2">
                {contact.email_status === "valid" ? (
                  <span className="text-green-600">{contact.email}</span>
                ) : (
                  <span className="text-green-600">
                    {contact.email}
                  </span>
                )}
              </td>
              <td
                className="px-4 py-2 text-blue-600 cursor-pointer underline"
                onClick={() => fetchWorkflow(data.bulk_enrichment.id, index)}
              >
                See Workflow
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showWorkflowModal && (
        <div className="fixed inset-0 z-50 backdrop-blur-sm bg-black/40 bg-opacity-40 backdrop-blur-sm flex items-center justify-center">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowWorkflowModal(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-700"
            >
              ✕
            </button>

            <h2 className="text-lg font-semibold text-gray-800 mb-2">
              Contact enrichment workflow
            </h2>

            <div className="mb-4">
              <h3 className="text-sm font-medium text-gray-600 mb-2">
                {enrichType} enrichment and qualification
              </h3>
              {/* <p className="text-xs text-gray-500 mb-3">
          Total consumed credit: <span className="font-mono">0</span>
        </p> */}

              {workflowLoading ? (
                <p className="text-sm text-gray-500">Loading...</p>
              ) : (
                <div className="border-l-2 border-gray-200 pl-4 space-y-4 max-h-110 overflow-y-auto pr-2">
                  {workflowData.map((step, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <span className="text-purple-500 mt-1">●</span>
                      <div>
                        <p className="text-sm font-semibold text-gray-800">
                          {step.tool}
                        </p>
                        <p className="text-xs text-gray-600">{step.status}</p>
                        {step.email && (
                          <p className="text-xs text-green-600 font-mono">
                            {step.email}
                          </p>
                        )}
                        {step.detail && (
                          <p className="text-xs text-gray-400">{step.detail}</p>
                        )}
                        {step.verification_status && (
                          <p className="text-xs text-blue-500 italic">
                            {step.verification_status} —{" "}
                            {step.verification_result}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileDetails;
