import { CreditCard, Download, Check, Eye } from "lucide-react";
import visa from "../../assets/visa.png";

("use client");

import { useState } from "react";
import { createPortal } from "react-dom";
import { useEffect } from "react";

export default function Billing() {
  const [paymentMethods, setPaymentMethods] = useState([]);
  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  useEffect(() => {
    fetchPaymentMethods();
    fetchInvoices();
  }, []);

  // State for modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("card");
  const [editingMethod, setEditingMethod] = useState(null);

  const [invoices, setInvoices] = useState([]);
  const [loadingInvoices, setLoadingInvoices] = useState(true);
  const [invoiceError, setInvoiceError] = useState(null);

  // Form state
  const [cardholderName, setCardholderName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiryMonth, setExpiryMonth] = useState("");
  const [expiryYear, setExpiryYear] = useState("");
  const [cvc, setCvc] = useState("");
  const [paypalEmail, setPaypalEmail] = useState("");

  // const [paymentMethods, setPaymentMethods] = useState(initialPaymentMethods)
  // const [isAddingCard, setIsAddingCard] = useState(false)
  // const [editingMethod, setEditingMethod] = useState(null)

  const fetchInvoices = async () => {
    try {
      setLoadingInvoices(true);
      setInvoiceError(null);
      const token = sessionStorage.getItem("access_token");
      if (!token) throw new Error("Authentication required");
      const response = await fetch(`${baseUrl}/razorpay/invoices/`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!response.ok) throw new Error("Failed to fetch invoices");
      const data = await response.json();
      console.log("Invoices:", data.invoices);
      setInvoices(data.invoices); // Make sure `data` is an array of invoice objects
    } catch (err) {
      setInvoiceError(err.message);
    } finally {
      setLoadingInvoices(false);
    }
  };

  const handleSetDefault = (id) => {
    setPaymentMethods(
      paymentMethods.map((method) => ({
        ...method,
        isDefault: method.id === id,
      }))
    );
  };

  const downloadPdf = async (url) => {
    try {
      const token = sessionStorage.getItem("access_token");
      if (!token) throw new Error("Authentication required");

      const response = await fetch(url, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("Response for PDF:", response);

      if (!response.ok) throw new Error("Failed to fetch PDF");

      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = downloadUrl;
      a.download = "invoice.pdf"; // You can customize filename
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(downloadUrl); // Clean up
    } catch (err) {
      console.error("PDF download error:", err);
      alert("Failed to download PDF.");
    }
  };

  const handleDeleteMethod = (id) => {
    setPaymentMethods(paymentMethods.filter((method) => method.id !== id));
  };

  const handleEditMethod = (method) => {
    setEditingMethod(method);
    setIsEditModalOpen(true);
    if (method.type === "credit") {
      setCardholderName(method.cardHolder);
      setExpiryMonth(method.expiry.split("/")[0]);
      setExpiryYear(method.expiry.split("/")[1]);
    } else if (method.type === "paypal") {
      setPaypalEmail(method.email);
    }
  };
  const handleAddPaymentMethod = async () => {
    const payload = {
      // cardholder_name: cardholderName,
      // card_number: cardNumber,
      // expiry_month: expiryMonth,
      // expiry_year: expiryYear,
      // cvv: cvc,

      method: "card",
      cardholder_name: "sdfwe",
      card_number: "4012888888881881",
      expiry_month: "10",
      expiry_year: "26",
      cvv: "133",
      set_as_default: false,
    };

    try {
      const yourToken = sessionStorage.getItem("access_token");
      if (!yourToken) throw new Error("Authentication required");
      const response = await fetch(`${baseUrl}/subscription/tokenize_card/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // Add Authorization if required
          Authorization: `Bearer ${yourToken}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add payment method");
      }

      console.log("Card added:", data);
      alert("Payment method added successfully!");
      fetchPaymentMethods(); // refresh list

      setIsAddModalOpen(false);
      resetForm();

      // Optionally refresh your list or update UI
      // fetchPaymentMethods();
    } catch (error) {
      console.error("Add card error:", error);
      alert("Failed to add payment method.");
    }
  };

  const fetchPaymentMethods = async () => {
    try {
      const token = sessionStorage.getItem("access_token");
      const response = await fetch(`${baseUrl}/subscription/cards/`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          // Include token if needed:
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      console.log("Payment methods:", JSON.stringify(data));
      const data2 = JSON.stringify(data);

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch payment methods");
      }

      // You might need to transform this data based on the API response format
      const formattedData =
        data?.cards?.map((card) => ({
          id: card.id,
          type: card.type || "credit", // Fallback to "credit" if type is not available
          name: card.cardHolder, // Use '****' if last4 is not available
          cardNumber: card.cardNumber, // Use '****' if last4 is not available
          expiry: card.expiry, // Fallback to 'N/A' if expiry details are missing
          cardHolder: card.cardHolder || "Unknown", // Fallback to 'Unknown' if cardholder name is not available
          isDefault: card.is_default || false,
          brand: card.brand || "Unknown", // Fallback to 'Unknown' if brand is missing
        })) || [];

      console.log("Formatted payment methods:", JSON.stringify(formattedData));

      setPaymentMethods(formattedData);
    } catch (error) {
      console.error("Fetch cards error:", error);
      toast.error("Failed to fetch payment methods.");
    }
  };

  const handleUpdatePaymentMethod = () => {
    if (!editingMethod) return;

    setPaymentMethods(
      paymentMethods.map((method) => {
        if (method.id === editingMethod.id) {
          if (method.type === "credit") {
            return {
              ...method,
              cardHolder: cardholderName || method.cardHolder,
              expiry: `${expiryMonth || method.expiry.split("/")[0]}/${
                expiryYear || method.expiry.split("/")[1]
              }`,
            };
          } else if (method.type === "paypal") {
            return {
              ...method,
              email: paypalEmail || method.email,
            };
          }
        }
        return method;
      })
    );

    // Reset form and close modal
    resetForm();
    setIsEditModalOpen(false);
    setEditingMethod(null);
  };

  const resetForm = () => {
    setCardholderName("");
    setCardNumber("");
    setExpiryMonth("");
    setExpiryYear("");
    setCvc("");
    setPaypalEmail("");
  };

  // const handleSetDefault = (id) => {
  //   setPaymentMethods(
  //     paymentMethods.map((method) => ({
  //       ...method,
  //       isDefault: method.id === id,
  //     })),
  //   )
  // }

  // const handleDeleteMethod = (id) => {
  //   setPaymentMethods(paymentMethods.filter((method) => method.id !== id))
  // }

  const getBrandLogo = (brand) => {
    switch (brand) {
      case "visa":
        return "/placeholder.svg?height=40&width=60";
      case "mastercard":
        return "/placeholder.svg?height=40&width=60";
      case "paypal":
        return "/placeholder.svg?height=40&width=60";
      default:
        return "/placeholder.svg?height=40&width=60";
    }
  };

  // Modal component
  const Modal = ({ isOpen, onClose, title, children, footer }) => {
    if (!isOpen) return null;

    return createPortal(
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-auto">
          <div className="p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">{title}</h2>
              <button
                onClick={onClose}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <div className="mb-6">{children}</div>
            <div className="flex justify-end space-x-2">{footer}</div>
          </div>
        </div>
      </div>,
      document.body
    );
  };
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="flex justify-between items-start mb-6">
        <h1 className="text-2xl font-bold">Billing information</h1>
      </div>
      {/* 
      <div className="mb-8">
        <p className="text-sm text-gray-600">, , IN</p>
        <p className="text-sm text-gray-600">27ABAFG4284D1ZK</p>
      </div> */}
      {/* <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm"> */}
      {/* <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-6">
          <h2 className="text-2xl font-semibold mb-2">Payment Methods</h2>
          <p className="text-gray-500">
            Manage your billing information and payment methods
          </p>
        </div>

        <div className="p-6 flex flex-rows grid grid-cols-3 px-8 flex-wrap gap-4 space-y-4">
          {paymentMethods.map((method) => (
            <div key={method.id} className="relative h-50">
              {method.isDefault && (
                <div className="absolute -top-4 -right-4 z-20">
                  <div className="h-6 w-6 text-green-500 bg-white rounded-full flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-6 h-6"
                    >
                      <path
                        fillRule="evenodd"
                        d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
              )}

              <div
                className={`relative overflow-hidden rounded-xl border ${
                  method.isDefault
                    ? "border-green-500 shadow-md"
                    : "border-gray-200"
                } p-1`}
              >
                {method.type === "credit" || method.type === "debit" ? (
                  <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-lg p-6">
                    <div className="flex justify-between items-start mb-8">
                      <div className="space-y-1">
                        <p className="text-sm opacity-80">Card Holder</p>
                        <p className="font-medium">{method.cardHolder}</p>
                      </div>
                      <img
                        src={getBrandLogo(method.brand) || "/placeholder.svg"}
                        alt={method.brand}
                        className="h-10 w-16 object-contain"
                      />
                    </div>
                    <div className="mb-6">
                      <p className="text-xl tracking-widest font-mono">
                        {method.cardNumber}
                      </p>
                    </div>
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-xs opacity-80">Expires</p>
                        <p>{method.expiry}</p>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          className="h-8 w-8 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center"
                          onClick={() => handleEditMethod(method)}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="w-4 h-4"
                          >
                            <path d="M21.731 2.269a2.625 2.625 0 00-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 000-3.712zM19.513 8.199l-3.712-3.712-12.15 12.15a5.25 5.25 0 00-1.32 2.214l-.8 2.685a.75.75 0 00.933.933l2.685-.8a5.25 5.25 0 002.214-1.32L19.513 8.2z" />
                          </svg>
                        </button>
                        <button
                          className="h-8 w-8 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center"
                          onClick={() => handleDeleteMethod(method.id)}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="w-4 h-4"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.5 4.478v.227a48.816 48.816 0 013.878.512.75.75 0 11-.256 1.478l-.209-.035-1.005 13.07a3 3 0 01-2.991 2.77H8.084a3 3 0 01-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 01-.256-1.478A48.567 48.567 0 017.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 013.369 0c1.603.051 2.815 1.387 2.815 2.951zm-6.136-1.452a51.196 51.196 0 013.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 00-6 0v-.113c0-.794.609-1.428 1.364-1.452zm-.355 5.945a.75.75 0 10-1.5.058l.347 9a.75.75 0 101.499-.058l-.346-9zm5.48.058a.75.75 0 10-1.498-.058l-.347 9a.75.75 0 001.5.058l.345-9z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : method.type === "paypal" ? (
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-6">
                    <div className="flex justify-between items-center">
                      <div className="space-y-1">
                        <p className="font-medium text-lg">PayPal Account</p>
                        <p>{method.email}</p>
                      </div>
                      <img
                        src={getBrandLogo(method.brand) || "/placeholder.svg"}
                        alt="PayPal"
                        className="h-10 w-16 object-contain"
                      />
                    </div>
                    <div className="flex justify-end mt-8 space-x-2">
                      <button
                        className="h-8 w-8 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center"
                        onClick={() => handleEditMethod(method)}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="w-4 h-4"
                        >
                          <path d="M21.731 2.269a2.625 2.625 0 00-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 000-3.712zM19.513 8.199l-3.712-3.712-12.15 12.15a5.25 5.25 0 00-1.32 2.214l-.8 2.685a.75.75 0 00.933.933l2.685-.8a5.25 5.25 0 002.214-1.32L19.513 8.2z" />
                        </svg>
                      </button>
                      <button
                        className="h-8 w-8 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center"
                        onClick={() => handleDeleteMethod(method.id)}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="w-4 h-4"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.5 4.478v.227a48.816 48.816 0 013.878.512.75.75 0 11-.256 1.478l-.209-.035-1.005 13.07a3 3 0 01-2.991 2.77H8.084a3 3 0 01-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 01-.256-1.478A48.567 48.567 0 017.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 013.369 0c1.603.051 2.815 1.387 2.815 2.951zm-6.136-1.452a51.196 51.196 0 013.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 00-6 0v-.113c0-.794.609-1.428 1.364-1.452zm-.355 5.945a.75.75 0 10-1.5.058l.347 9a.75.75 0 101.499-.058l-.346-9zm5.48.058a.75.75 0 10-1.498-.058l-.347 9a.75.75 0 001.5.058l.345-9z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                ) : null}

                {!method.isDefault && (
                  <button
                    className="absolute bottom-2 ml-auto right-2 text-xs px-2 py-1 bg-white hover:bg-gray-100 rounded text-gray-700"
                    onClick={() => handleSetDefault(method.id)}
                  >
                    Set as default
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 flex justify-center">
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
            onClick={() => {
              resetForm()
              setActiveTab("card")
              setIsAddModalOpen(true)
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 mr-2">
              <path
                fillRule="evenodd"
                d="M12 3.75a.75.75 0 01.75.75v6.75h6.75a.75.75 0 010 1.5h-6.75v6.75a.75.75 0 01-1.5 0v-6.75H4.5a.75.75 0 010-1.5h6.75V4.5a.75.75 0 01.75-.75z"
                clipRule="evenodd"
              />
            </svg>
            Add Payment Method
          </button>
        </div>
      </div> */}

      {/* Add Payment Method Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add Payment Method"
        footer={
          <>
            <button
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
              onClick={() => setIsAddModalOpen(false)}
            >
              Cancel
            </button>
            <button
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              onClick={handleAddPaymentMethod}
            >
              Save
            </button>
          </>
        }
      >
        <div className="mb-4">
          <div className="flex border-b border-gray-200">
            <button
              className={`px-4 py-2 ${
                activeTab === "card"
                  ? "border-b-2 border-blue-500 text-blue-600"
                  : "text-gray-500"
              }`}
              onClick={() => setActiveTab("card")}
            >
              Card
            </button>
            <button
              className={`px-4 py-2 ${
                activeTab === "paypal"
                  ? "border-b-2 border-blue-500 text-blue-600"
                  : "text-gray-500"
              }`}
              onClick={() => setActiveTab("paypal")}
            >
              PayPal
            </button>
          </div>

          {activeTab === "card" ? (
            <div className="space-y-4 mt-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Cardholder Name
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="John Doe"
                  value={cardholderName}
                  onChange={(e) => setCardholderName(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Card Number
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="4242 4242 4242 4242"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Month
                  </label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    value={expiryMonth}
                    onChange={(e) => setExpiryMonth(e.target.value)}
                  >
                    <option value="">Month</option>
                    {Array.from({ length: 12 }, (_, i) => (
                      <option
                        key={i}
                        value={(i + 1).toString().padStart(2, "0")}
                      >
                        {(i + 1).toString().padStart(2, "0")}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Year
                  </label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    value={expiryYear}
                    onChange={(e) => setExpiryYear(e.target.value)}
                  >
                    <option value="">Year</option>
                    {Array.from({ length: 10 }, (_, i) => (
                      <option
                        key={i}
                        value={(new Date().getFullYear() + i)
                          .toString()
                          .slice(-2)}
                      >
                        {new Date().getFullYear() + i}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    CVC
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="123"
                    value={cvc}
                    onChange={(e) => setCvc(e.target.value)}
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4 mt-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  PayPal Email
                </label>
                <input
                  type="email"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="email@example.com"
                  value={paypalEmail}
                  onChange={(e) => setPaypalEmail(e.target.value)}
                />
              </div>
              <div className="p-4 bg-gray-50 rounded-md">
                <p className="text-sm text-gray-500">
                  You will be redirected to PayPal to complete the setup.
                </p>
              </div>
            </div>
          )}
        </div>
      </Modal>

      {/* Edit Payment Method Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setEditingMethod(null);
        }}
        title="Edit Payment Method"
        footer={
          <>
            <button
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
              onClick={() => {
                setIsEditModalOpen(false);
                setEditingMethod(null);
              }}
            >
              Cancel
            </button>
            <button
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              onClick={handleUpdatePaymentMethod}
            >
              Save Changes
            </button>
          </>
        }
      >
        {editingMethod && editingMethod.type === "credit" ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Cardholder Name
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                placeholder="John Doe"
                value={cardholderName}
                onChange={(e) => setCardholderName(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Expiry Month
                </label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  value={expiryMonth}
                  onChange={(e) => setExpiryMonth(e.target.value)}
                >
                  {Array.from({ length: 12 }, (_, i) => (
                    <option key={i} value={(i + 1).toString().padStart(2, "0")}>
                      {(i + 1).toString().padStart(2, "0")}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Expiry Year
                </label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  value={expiryYear}
                  onChange={(e) => setExpiryYear(e.target.value)}
                >
                  {Array.from({ length: 10 }, (_, i) => (
                    <option
                      key={i}
                      value={(new Date().getFullYear() + i)
                        .toString()
                        .slice(-2)}
                    >
                      {new Date().getFullYear() + i}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        ) : editingMethod && editingMethod.type === "paypal" ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                PayPal Email
              </label>
              <input
                type="email"
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                placeholder="email@example.com"
                value={paypalEmail}
                onChange={(e) => setPaypalEmail(e.target.value)}
              />
            </div>
          </div>
        ) : null}
      </Modal>
      {/* </div> */}
      {/* <div className="bg-white p-6 mt-6 rounded-lg border border-gray-200 shadow-sm">
  <h2 className="text-lg font-medium mb-4">Invoices</h2>

  {loadingInvoices ? (
    <div className="text-gray-500">Loading invoices...</div>
  ) : invoiceError ? (
    <div className="text-red-600">Error: {invoiceError}</div>
  ) : invoices.length === 0 ? (
    <div className="text-gray-500">No invoices found.</div>
  ) : (
    <div className="border rounded-md overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Date</th>
            <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Amount</th>
            <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Status</th>
            <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Download</th>
          </tr>
        </thead>
        <tbody>
          {invoices.map((invoice, index) => (
            <tr key={index} className="border-t">
              <td className="px-4 py-3 text-sm">
                {new Date(invoice.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </td>
              <td className="px-4 py-3 text-sm">${invoice.amount}</td>
              <td className="px-4 py-3 text-sm text-green-600 flex items-center gap-1">
                <Check className="h-4 w-4" /> {invoice.status}
              </td>
              <td className="px-4 py-3 text-sm">
                <a
                  href={invoice.download_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 flex items-center gap-1"
                >
                  <Download className="h-4 w-4" /> Download
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )}
</div> */}

      <div className="bg-white p-6 mt-6 rounded-lg border border-gray-200 shadow-sm">
        <h2 className="text-lg font-medium mb-4">Invoices</h2>
        <div className="border rounded-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                  Date
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                  Amount
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                  Download
                </th>
                {/* <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                  See Details
                </th> */}
              </tr>
            </thead>
            <tbody>
              {Array.isArray(invoices) && invoices.length > 0 ? (
                invoices.map((invoice, index) => (
                  <tr className="border-t" key={index}>
                    <td className="px-4 py-3 text-sm">{invoice.date}</td>
                    <td className="px-4 py-3 text-sm">${invoice.amount}</td>
                    <td className="px-4 py-3 text-sm text-green-600 flex items-center gap-1">
                      <Check className="h-4 w-4" /> {invoice.status}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {invoice.pdf_download_url ? (
                        <button
                          onClick={() => downloadPdf(invoice.pdf_download_url)}
                          className="text-blue-600 hover:text-blue-800 flex items-center gap-1"
                        >
                          <Download className="h-4 w-4" /> Download
                        </button>
                      ) : (
                        <span className="text-gray-400 italic">
                          Unavailable
                        </span>
                      )}
                    </td>

                    {/* <td className="px-4 py-3 text-sm">
                        <Eye className="h-6 w-6" />
                    </td> */}
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="4"
                    className="px-4 py-6 text-sm text-center text-gray-500"
                  >
                    No invoices found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// import React, { useState, useEffect } from "react";

// function TableSection() {
//   // const [data, setData] = useState([]);
//   // const [loading, setLoading] = useState(true);
//   // const [page, setPage] = useState(1);
//   // const [rowsPerPage, setRowsPerPage] = useState(20);
//   // const [totalRows, setTotalRows] = useState(0);
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [page, setPage] = useState(1);
//   const [rowsPerPage, setRowsPerPage] = useState(20);
//   const [totalRows, setTotalRows] = useState(0);

//   // Filters
//   const [serverFilter, setServerFilter] = useState("");
//   const [statusFilter, setStatusFilter] = useState("");
//   const [healthFilter, setHealthFilter] = useState("");
//   const API_URL =
//     "https://87b1-202-3-77-168.ngrok-free.app/api/financial-metrics/";

// const fetchData = async (page) => {
//   setLoading(true);
//   try {
//     const res = await fetch("https://acb4-202-3-77-168.ngrok-free.app/api/financial-metrics", {
//       method: "GET",
//       headers: {
//         "Content-Type": "application/json",
//       },
//     });

//     console.log("response1:", res);

//     if (res.ok) {
//       const json = await res.json(); // ✅ await here
//       console.log("json2:", json);
//       setData(json.results || []);
//       setTotalRows(json.count || 0);
//     } else {
//       throw new Error(`HTTP error: ${res.status} ${res.statusText}`);
//     }
//   } catch (err) {
//     console.error("Failed to fetch fleet data:", err.message);
//   } finally {
//     setLoading(false);
//   }
// };

//   // reload whenever page or pageSize changes
//   useEffect(() => {
//     fetchData(page);
//   }, [page]);

//   // useEffect(() => {
//   //   const loadData = async () => {
//   //     setLoading(true);
//   //     const result = await fetchFleetData(page, rowsPerPage);
//   //     setData(result.data);
//   //     setTotalRows(result.total);
//   //     setLoading(false);
//   //   };

//   //   loadData();
//   // }, [page, rowsPerPage]);

//   // const handlePageChange = (event, newPage) => {
//   //   setPage(newPage);
//   // };

//   // const handleRowsPerPageChange = (event) => {
//   //   setRowsPerPage(parseInt(event.target.value, 10));
//   //   setPage(1);
//   // };

//   const handlePageChange = (e, newPage) => {
//     setPage(newPage);
//   };

//   const handleRowsPerPageChange = (e) => {
//     // setRowsPerPage(parseInt(e.target.value, 10));
//     setPage(1);
//   };

//   const handleClearFilters = () => {
//     setServerFilter("");
//     setStatusFilter("");
//     setHealthFilter("");
//   };

//   // Calculate display range
//   // const startIndex = (page - 1) * rowsPerPage + 1;
//   // const endIndex = Math.min(startIndex + rowsPerPage - 1, totalRows);
//   const pageCount = Math.ceil(totalRows / 20);

//   return (
//     <div className="flex flex-col w-full">
//     </div>
//   );
// }

// export default TableSection;
