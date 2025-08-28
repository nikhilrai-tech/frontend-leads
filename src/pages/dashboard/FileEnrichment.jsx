"use client";
import { useEffect, useState } from "react";
import { Upload, Download, FileText, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button2";
// import email from "../../../public/files/"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { Skeleton } from "../../components/ui/skeleton";

export default function FileEnrichment() {
  const [loading, setLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [recentFiles, setRecentFiles] = useState([]);

  useEffect(() => {
    fetchEnrichedFiles();
  }, []);

  const navigate = useNavigate();
  const baseUrl = import.meta.env.VITE_API_BASE_URL || "";

  const handleSeeDetails = (id) => {
    console.log(id);
    navigate(`/dashboard/enrichment-details/${id}`);
  };

  const fetchEnrichedFiles = async () => {
    setIsFetching(true); // 👈 Start loading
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
      setIsFetching(false); // 👈 End loading
    }
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      // Mock upload process
      await new Promise((resolve) => setTimeout(resolve, 2000));
      await fetchEnrichedFiles();
    } catch (err) {
      console.error("Upload error:", err);
      alert("File upload failed.");
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      completed: "bg-green-100 text-green-800 border-green-200",
      processing: "bg-yellow-100 text-yellow-800 border-yellow-200",
      failed: "bg-red-100 text-red-800 border-red-200",
    };

    return (
      <span
        className={`px-3 py-1 rounded-full text-xs font-medium border ${
          statusConfig[status] || statusConfig.completed
        }`}
      >
        {status || "completed"}
      </span>
    );
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">File Enrichment</h1>
      </div>

      {/* Guidance Section */}
      <Card className="border-blue-200 bg-blue-50 w-full">
        <CardContent className="p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row items-start sm:space-x-3 space-y-3 sm:space-y-0">
            <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0" />
            <div className="space-y-3 w-full">
              <p className="text-blue-800 font-medium text-base">
                Don't know which input data to upload?
              </p>
              <div className="space-y-4 text-sm text-blue-700">
                {/* Email Enrichment */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:space-x-2">
                  <span className="font-semibold min-w-max">
                    Email enrichment:
                  </span>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:flex-wrap gap-1">
                    <span>
                      Contact first name, last name and company name or domain
                      required.
                    </span>
                    {/* <Button
                      variant="link"
                      className="h-auto p-0 text-blue-600 underline text-sm"
                    >
                      Download example
                    </Button> */}
                  </div>
                  {/* <Button
                    variant="link"
                    className="h-auto p-0 text-blue-600 underline text-sm"
                  >
                    Download example
                  </Button> */}
                  <div>
                  <a
                   href="/email_enrichment.csv"
              download
                    className="text-blue-700 underline text-md font-semibold p-0 m-0 leading-none"

                  >
                    Download example
                  </a>
                  </div>
                </div>

                {/* Phone Enrichment */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:space-x-2">
                  <span className="font-semibold min-w-max">
                    Phone enrichment:
                  </span>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:flex-wrap gap-1">
                    <span>Contact LinkedIn URL required.</span>
                  </div>
                    <div>
                  <a
                   href="/phone_enrichment.csv"
              download
                    className="text-blue-700 underline text-md font-semibold p-0 m-0 leading-none"

                  >
                    Download example
                  </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* File Upload Section */}
      <Card className="border-gray-200 bg-gray-50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Upload className="h-5 w-5" />
            <span>Upload File</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors">
            <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Upload className="h-8 w-8 text-gray-500" />
            </div>
            <div className="space-y-2 mb-4">
              <p className="text-lg font-medium text-gray-700">
                Drag and drop your CSV or Excel file here
              </p>
              <p className="text-gray-500">or</p>
            </div>
            <div className="relative inline-block">
              <input
                type="file"
                id="file-upload"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                onChange={handleFileChange}
                accept=".csv,.xlsx,.xls"
                disabled={loading}
              />
              <Button disabled={loading} size="lg">
                {loading ? "Uploading..." : "Browse Files"}
              </Button>
            </div>
            <p className="text-xs text-gray-500 mt-4">
              Supported formats: .csv, .xlsx, .xls (Max 10MB)
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Recent Files Section */}
      <Card className="overflow-hidden bg-white border border-gray-100 shadow shadow-md md:col-span-2 xl:col-span-3">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5" />
            <span>Recent Files</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>File Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Records</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isFetching ? (
                Array.from({ length: 3 }).map((_, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <Skeleton className="h-4 w-32" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-6 w-20 rounded-full" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-16" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-24" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-8 w-24" />
                    </TableCell>
                  </TableRow>
                ))
              ) : recentFiles.length > 0 ? (
                recentFiles.map((file, index) => (
                  <TableRow key={index} className="hover:bg-gray-50">
                    <TableCell className="font-medium">
                      <div className="flex items-center space-x-2">
                        <FileText className="h-4 w-4 text-gray-500" />
                        <span>{file.file_name || "Untitled"}</span>
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(file.status)}</TableCell>
                    <TableCell className="text-gray-600">
                      {file.records || "N/A"}
                    </TableCell>
                    <TableCell className="text-gray-600">
                      {file.date
                        ? new Date(file.date).toLocaleDateString()
                        : "N/A"}
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleSeeDetails(file.id)}
                        >
                          View Details
                        </Button>
                        {/* {file.status === "completed" && (
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-1" />
                            Download
                          </Button>
                        )} */}
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="text-center py-8 text-gray-500"
                  >
                    <div className="flex flex-col items-center space-y-2">
                      <FileText className="h-8 w-8 text-gray-300" />
                      <span>No files uploaded yet</span>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
