import React, { useState } from "react";
import { useUserStore } from "../stores/userStore"; // Create this store
import Button from "../components/ui/Button2";
import { useNavigate } from "react-router-dom";


const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
    const navigate = useNavigate();
      const [showPopup, setShowPopup] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { setUser } = useUserStore(); // Get setUser from store

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const baseUrl = import.meta.env.VITE_API_BASE_URL;

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setLoading(true);
  //   setError("");

  //   try {
  //     const response = await fetch(
  //       `${baseUrl}/login",
  //       {
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //         body: JSON.stringify(formData),
  //       }
  //     );

  //     const data = await response.json();

  //     if (!response.ok) {
  //       throw new Error(data.detail || "Login failed");
  //     }

  //     // Handle successful login (e.g., save token, redirect user)
  //     console.log("Login successful:", data);
  //     alert("Login successful!");
  //     localStorage.setItem("token", data.token); // Assuming API returns a token
  //       setTimeout(() => {
  //         window.location.href = "/dashboard"; // Change to your desired route
  //       }, 1000);
  //   } catch (error) {
  //     console.error("Login error:", error);
  //     setError(error.message);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleForgotPassword = async (email) => {
        setError("");
    try {
      const response = await fetch(`${baseUrl}/user/request-reset-email/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: email }), // replace with dynamic email if needed
      });

      if (!response.ok) {
        throw new Error("Failed to request reset email");
      }

      const data = await response.json();
      console.log("Success:", data);
      // alert("Please check your email. Password reset email sent successfully!");
              setShowPopup(true);

      // Navigate to /forgotpass
      // navigate("/forgotpass");
    } catch (error) {
      console.error("Error:", error);
      // setError("Please enter a valid email before sending the reset email.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${baseUrl}/user/login/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      console.log(data);
      if (response.ok) {
        console.log("refresh token " + JSON.stringify(data.tokens["refresh"]));
        console.log("access token " + JSON.stringify(data.tokens["access"]));
        const ref_token = data.tokens["refresh"];
        const access_token = data.tokens["access"];

        // Store tokens
        localStorage.setItem("ref_token", data.tokens.refresh);
        sessionStorage.setItem("access_token", data.tokens.access);

        // Store full user data in global state and localStorage
        const userData = {
          id: data.id,
          username: data.username,
          email: data.email,
          first_name: data.first_name,
          last_name: data.last_name,
          auth_provider: data.auth_provider,
          is_verified: data.is_verified,
          credits: data.credits,
          subscription_plan: data.subscription_plan,
          referral_code: data.referral_code,
          referred_by: data.referred_by,
          third_party_verified: data.third_party_verified,
          third_party_response: data.third_party_response,
          is_active: data.is_active,
          is_staff: data.is_staff,
          created_at: data.created_at,
          updated_at: data.updated_at,
          profile_picture: data.profile_picture,
          bio: data.bio,
          phone_number: data.phone_number,
          is_2fa_enabled: data.is_2fa_enabled,
          tokens: {
            refresh: data.tokens?.refresh || "",
            access: data.tokens?.access || "",
          },
          api_key: data.api_key,
        };

        setUser(userData); // Save to global state
        localStorage.setItem("userData", JSON.stringify(userData));

        setTimeout(() => {
          window.location.href = "/dashboard"; // Redirect to your desired route
        }, 1000);
      } else {
        setError(data.detail);
      }

      // // Save token to localStorage
      // localStorage.setItem("ref_token", ref_token);
      // // localStorage.setItem("access_token", access_token);
      // sessionStorage.setItem("access_token", access_token);

      // // Verify token
      // const refresh_token = localStorage.getItem("ref_token");
    } catch (error) {
      console.error("Login error:", error);
      setError(error.detail);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");

      if (!token) throw new Error("Authentication required");

      console.log("Stored Token:", token);

      // Verify token
      const verifyResponse = await fetch(`${baseUrl}/verify?token=${token}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      console.log("Verification Response:", verifyResponse);
      if (!verifyResponse.ok) {
        throw new Error("Verification failed. Please try again.");
      }

      // Redirect to dashboard on successful verification
      alert("Login & Verification successful!");
      setTimeout(() => {
        window.location.href = "/dashboard"; // Redirect to your desired route
      }, 1000);
    } catch (error) {
      console.error("Login error:", error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white py-10 px-6 sm:px-6 lg:px-6">
      {/* Header */}
      <div className="max-w-md w-full mb-10 items-start">
        <h2 className="mt-6 text-center text-3xl font-bold text-gray-900">
          Sign in to your account
        </h2>
      </div>

      <div className="max-w-md w-full space-y-8 border border-gray-200 rounded-lg shadow-lg p-10">
        {/* Google Sign-In Button */}
        {/* <button
          type="button"
          className="w-full flex justify-center items-center gap-2 py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >

          Sign in with Google
        </button> */}

        {/* Divider */}
        {/* <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-gray-50 text-gray-500">Or</span>
          </div>
        </div> */}

        {/* Email and Password Form */}
        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div className="rounded-md shadow-sm">
            {/* Email Field */}
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="appearance-none rounded-t-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="Email address"
            />
          </div>
          {/* Password Field */}
          <div className="rounded-md shadow-sm">
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              value={formData.password}
              onChange={handleChange}
              className="appearance-none rounded-b-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="Password"
            />
          </div>
          {/* Error Message */}
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          {/* Remember Me and Forgot Password */}
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              {/* <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
              />
              <label htmlFor="remember-me" className="ml-2 text-sm text-gray-900">
                Remember me
              </label> */}
            </div>

            {/* <div className="text-sm">
              <a {onClick()=>handleForgotPassword(formData.email)} className="font-medium text-indigo-600 hover:text-indigo-500">
                Forgot password?
              </a>
            </div> */}
            <div className="text-sm">
              <button
      onClick={() => handleForgotPassword(formData.email)}
                className="font-medium text-indigo-600 hover:text-indigo-500"
              >
                Forgot password?
              </button>
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className={`group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white ${
              loading ? "bg-gray-400 cursor-not-allowed" : "hover:bg-indigo-700"
            } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500`}
          >
            {loading ? "Signing in..." : "Sign in"}
          </Button>
        </form>
        {showPopup && (
          <div className="fixed inset-0 backdrop-blur-sm bg-white/30 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl border border-gray-200 shadow-lg p-6 max-w-md w-full relative">
              {/* Modal Content */}
              <h2 className="text-xl font-semibold mb-4">
               🔐 You're One Step Away!
              </h2>
              <p className="mb-2">
                Please check your email. Password reset email sent successfully!
              </p>

              {/* Bottom Right Ok Button */}
              <div className="flex justify-end">
                <button
                  onClick={() => {
                    setShowPopup(false);
                    // window.location.href = "/login";
                  }}
                  className="px-4 py-1 bg-[#2d327e] text-white rounded hover:bg-blue-700"
                >
                  Ok
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Sign-Up Link */}
      <div className="text-center mt-4">
        <p className="text-sm text-gray-600">
          Haven’t joined us yet?{" "}
          <a
            href="/signup"
            className="font-medium text-indigo-600 hover:text-indigo-500"
          >
            Start with free credits
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
