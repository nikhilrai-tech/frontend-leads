import React, { useState, useEffect } from "react";
// import { useUserStore } from "../stores/userStore"; // Create this store
import Button from "../components/ui/Button2";
import { useNavigate } from "react-router-dom";

import { useSearchParams } from "react-router-dom";

const ConfirmEmail = () => {
      const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });
  const [uidb64, setUidb64] = useState("");
  const [token, setToken] = useState("");


    const baseUrl = import.meta.env.VITE_API_BASE_URL;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
//   const { setUser } = useUserStore(); // Get setUser from store
  
  // Handle input change


  useEffect(() => {
    const uid = searchParams.get("uidb64");
    const tok = searchParams.get("token");

    if (uid && tok) {
      setUidb64(uid);
      setToken(tok);
    } else {
      setError("Invalid or missing reset credentials.");
    }
  }, [searchParams]);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
const handlereset = async (e) => {
    e.preventDefault();
    setError("");

    const { password, confirmPassword } = formData;

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${baseUrl}/user/confirm-email-update/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          uidb64,
          token,
        }),
      });

      if (response.ok) {
        alert("✅ Password reset successful. Redirecting to login...");
        setTimeout(() => {
          window.location.href = "/login";
        }, 1500);
      } else {
        const data = await response.json();
        setError(data.message || "Failed to reset email.");
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };



//   const handlereset = async (e) => {
      
//   }

  
 return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-6 sm:px-6 lg:px-6">
      {/* Header */}
      <div className="max-w-md w-full mb-10 items-start">
        <h2 className="text-center text-3xl font-bold text-black">
          Reset your Email
        </h2>
      </div>

      <div className="max-w-md w-full space-y-8 border border-gray-200 rounded-lg shadow p-10">
        <form className="mt-8 space-y-6">
          {/* <div className="rounded-md shadow-sm">
            <input
              id="password"
              name="password"
              type="password"
              required
              value={formData.password}
              onChange={handleChange}
              className="appearance-none rounded-b-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="Password"
            />
          </div>

          <div className="rounded-md shadow-sm">
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              required
              value={formData.confirmPassword}
              onChange={handleChange}
              className="appearance-none rounded-b-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="Confirm Password"
            />
          </div> */}
          <div className="flex  items-center justify-center">
            Are you sure you want to reset your email?
            </div>

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          <div className="flex flex-row gap-4">

          <Button variant="secondary" onClick={() => window.location.href = "/dashboard"} disabled={loading} className="w-full">
            {loading ? "Redirecting..." : "Cancel"}
          </Button>

          <Button onClick={handlereset} disabled={loading} className="w-full">
            {loading ? "Resetting..." : "Reset Email"}
          </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ConfirmEmail;
