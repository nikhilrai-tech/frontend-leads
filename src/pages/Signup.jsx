import React, { useState } from "react";
import Button from "../components/ui/Button2";

const Signup = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    username: "",
    first_name: "",
    last_name: "",
  });
  // const [showPopup, setShowPopup] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [password, setShowPassword] = useState(false);
  const [passwordMatchError, setPasswordMatchError] = useState("");

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedFormData = { ...formData, [name]: value };
    setFormData(updatedFormData);

    // Live password confirmation check
    if (name === "password" || name === "passwordConfirm") {
      if (
        updatedFormData.passwordConfirm &&
        updatedFormData.password !== updatedFormData.passwordConfirm
      ) {
        setPasswordMatchError("Passwords do not match");
      } else {
        setPasswordMatchError("");
      }
    }
  };

  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  const togglePasswordVisibility = () => {
    setShowPassword(!password);
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccessMessage("");

    // Validate password match
    if (formData.password !== formData.passwordConfirm) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    } else if (formData.password.length < 6) {
      setError("Password should be at least 8 characters long");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`${baseUrl}/user/register/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          first_name: formData.fname,
          last_name: formData.lname,
          username: formData.username,
          // confirm_password: formData.passwordConfirm
        }),
      });
      console.log(response);
      const data = await response.json();
      console.log(data);

      if (response.ok) {
        setSuccessMessage("Signup successful! Redirecting...");

        setFormData({ email: "", password: "" });
        // alert("Please check you email for verification link.");
        setShowPopup(true);

        // Redirect user after successful signup
        // setTimeout(() => {
        //   window.location.href = "/login"; // Change to your desired route
        // }, 2000);
      }

      if (!response.ok) {
        let errorMessages = [];

        // Check if the error key exists and is a stringified object
        if (typeof data.error === "string") {
          try {
            // Replace single quotes with double quotes to parse JSON (best effort)
            const safeString = data.error
              .replace(/'/g, '"')
              .replace(/ErrorDetail\(string="(.*?)", code="(.*?)"\)/g, '"$1"');
            const parsed = JSON.parse(safeString);

            errorMessages = Object.entries(parsed).map(
              ([field, messages]) =>
                `${field}: ${
                  Array.isArray(messages) ? messages.join(", ") : messages
                }`
            );
          } catch (err) {
            errorMessages = ["Unable to parse error response."];
          }
        } else {
          errorMessages = ["An unknown error occurred."];
        }

        setError(errorMessages.join("\n"));
      }
    } catch (error) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-10 sm:px-6 lg:px-10 ">
      <div className="max-w-md w-full ">
        <div className="flex flex-col sm:flex-row  sm:justify-between items-center mb-4">
          <h2 className="text-xl font-bold  text-gray-900 text-center sm:text-left">
            Create your Account
          </h2>
          <p className="text-sm text-gray-600 mt-2 sm:mt-0">
            or{" "}
            <a
              href="/login"
              className="font-medium text-indigo-600 hover:text-indigo-500"
            >
              Login
            </a>
          </p>
        </div>
      </div>

      <div className="max-w-md shadow-lg w-full space-y-8 border border-gray-200 rounded-lg p-7">
        {/* Google Sign-Up Button */}
        {/* <div>
          <button
            type="button"
            className="w-full flex justify-center items-center gap-2 py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Sign up with Google
          </button>
        </div> */}

        {/* Divider */}
        {/* <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-gray-50 text-gray-500">OR</span>
          </div>
        </div> */}

        {/* Email and Password Form */}
        <form className="mb-8 space-y-6" onSubmit={handleSubmit}>
          {/* Email Field */}
          <div>
            <label htmlFor="fname" className="sr-only">
              First Name
            </label>
            <input
              id="fname"
              name="fname"
              type="fname"
              value={formData.fname}
              onChange={handleChange}
              autoComplete="fname"
              required
              className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="First Name "
            />
          </div>
          <div>
            <label htmlFor="lname" className="sr-only">
              Last Name
            </label>
            <input
              id="lname"
              name="lname"
              type="lname"
              value={formData.lname}
              onChange={handleChange}
              autoComplete="lname"
              required
              className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="Last Name "
            />
          </div>
          <div>
            <label htmlFor="username" className="sr-only">
              Username
            </label>
            <input
              id="username"
              name="username"
              type="username"
              value={formData.username}
              onChange={handleChange}
              autoComplete="username"
              required
              className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="Username"
            />
          </div>
          <div>
            <label htmlFor="email" className="sr-only">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              required
              className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="Email Address"
            />
          </div>

          {/* Password Field */}
          <div className="relative">
            <label htmlFor="password" className="sr-only">
              Password
            </label>
            <input
              id="password"
              name="password"
              type={password ? "text" : "password"}
              value={formData.password}
              onChange={handleChange}
              autoComplete="new-password"
              required
              className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="Password"
            />
            <button
              type="button"
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700"
              onClick={togglePasswordVisibility}
              aria-label={password ? "Hide password" : "Show password"}
            >
              {password ? (
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                  />
                </svg>
              ) : (
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              )}
            </button>
          </div>

          {/* Password Confirmation Field */}
          <div>
            <label htmlFor="passwordConfirm" className="sr-only">
              Password Confirmation
            </label>
            <input
              id="passwordConfirm"
              name="passwordConfirm"
              type="password"
              value={formData.passwordConfirm}
              onChange={handleChange}
              autoComplete="new-password"
              required
              className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="Password Confirmation"
            />
          </div>

          {passwordMatchError && (
            <p className="text-red-500 text-sm mt-1">{passwordMatchError}</p>
          )}

          {/* Remember Me Checkbox */}
          {/* <div className="flex items-center">
            <input
              id="remember-me"
              name="remember-me"
              type="checkbox"
              className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
            />
            <label
              htmlFor="remember-me"
              className="ml-2 block text-sm text-gray-900"
            >
              Remember me
            </label>
          </div> */}

          {/* Error Message */}
          {/* {error && <p className="text-red-500 text-sm">{error}</p>} */}
          {typeof error === "string"
            ? error.split("\n").map((line, index) => (
                <p key={index} className="text-red-500 py-0 mb-2">
                  {line}
                </p>
              ))
            : null}

          {/* Success Message */}
          {successMessage && (
            <p className="text-green-500 text-sm">{successMessage}</p>
          )}

          {/* Sign-Up Button */}
          <div>
            <Button
              type="submit"
              disabled={loading}
              className={`group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white ${
                loading ? "bg-gray-400" : "bg-blu00 hover:bg-indigo-700"
              } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500`}
            >
              {loading
                ? "Signing up..."
                : "Sign up to unlock 50 complimentary credits"}
            </Button>
          </div>
        </form>
        {showPopup && (
          <div className="fixed inset-0 backdrop-blur-sm bg-white/30 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl border border-gray-200 shadow-lg p-6 max-w-md w-full relative">
              {/* Modal Content */}
              <h2 className="text-xl font-semibold mb-4">
                🎉 You’re Almost In!
              </h2>
              <p className="mb-2">
                We just sent you a verification link — check your inbox!
              </p>
              <p className="mb-2">📬 Don’t see it?</p>
              <p className="mb-2">Peek in your Spam or Promotions tab.</p>
              <p className="mb-2">
                Drag it to Primary and add us to your contacts — so you don’t
                miss enriched notifications.
              </p>
              <p className="mb-4">
                🔐 Once you click that link, you’re all set to log in and roll!
              </p>

              {/* Bottom Right Ok Button */}
              <div className="flex justify-end">
                <button
                  onClick={() => {
                    setShowPopup(false);
                    window.location.href = "/login";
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
      {/* Popup Window */}
      {/* {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-lg font-semibold">Check Your Email</h3>
            <p className="mt-2">A verification email has been sent to your inbox. Please check it before logging in.</p>
            <button
              className="mt-4 bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700"
              onClick={() => {
                setShowPopup(false);
                window.location.href = "/login"; // Redirect to login page
              }}
            >
              OK
            </button>
          </div>
        </div>
      )} */}
    </div>
  );
};

export default Signup;
