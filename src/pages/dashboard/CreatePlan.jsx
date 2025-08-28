import { useState, useEffect } from "react";
import { User, DollarSign, Globe, FileText } from "lucide-react";

const currencyOptions = ["USD", "INR", "EUR", "GBP", "AUD", "CAD", "JPY", "CNY"];
const periodOptions = ["monthly", "yearly"];

export default function CreatePlan() {
  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    currency: "INR",
    period: "monthly",
    interval: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "amount" ? (value === "" ? "" : Number(value)) : value,
    });
  };
  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Authentication required");

      const requestBody = {
        period: formData.period,
        interval: Number(formData.interval),
        item: {
          name: formData.name,
          amount: Number(formData.amount*100),
          currency: formData.currency,
          description: formData.description,
        },
      };

      const response = await fetch(
        `${baseUrl}/create_plan`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
          },
          body: JSON.stringify(requestBody),
        }
      );

      const data = await response.json();
      if (response.ok) {
        setSuccess("Plan created successfully!");
        setFormData({ name: "", amount: "", currency: "INR", period: "monthly", interval: "", description: "" });
      } else {
        throw new Error(data.detail || "Failed to create plan");
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Create New Plan</h1>
      <div className="bg-white rounded-lg shadow-md p-6">
        {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md">{error}</div>}
        {success && <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-md">{success}</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Plan Name</label>
              <div className="flex items-center border rounded-md px-3 py-2">
                <User className="h-5 w-5 text-gray-500 mr-2" />
                <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Premium Plan" className="w-full outline-none bg-transparent" required />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Amount</label>
              <div className="flex items-center border rounded-md px-3 py-2">
                <DollarSign className="h-5 w-5 text-gray-500 mr-2" />
                <input type="number" name="amount" value={formData.amount} onChange={handleChange} placeholder="0.00" className="w-full outline-none bg-transparent" required min="0" step="0.01" />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Currency</label>
              <select name="currency" value={formData.currency} onChange={handleChange} className="border rounded-md px-3 py-2 w-full">
                {currencyOptions.map((currency) => (
                  <option key={currency} value={currency}>{currency}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Period</label>
              <select name="period" value={formData.period} onChange={handleChange} className="border rounded-md px-3 py-2 w-full">
                {periodOptions.map((period) => (
                  <option key={period} value={period}>{period}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Interval</label>
              <input type="number" name="interval" value={formData.interval} onChange={handleChange} placeholder="1" className="border rounded-md px-3 py-2 w-full" required />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Description</label>
              <input type="text" name="description" value={formData.description} onChange={handleChange} placeholder="Plan features and benefits" className="border rounded-md px-3 py-2 w-full" required />
            </div>
          </div>

          <button type="submit" className="w-full px-4 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:bg-blue-300" disabled={loading}>
            {loading ? "Creating Plan..." : "Create Plan"}
          </button>
        </form>
      </div>
    </div>
  );
}
