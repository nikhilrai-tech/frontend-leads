import { useState, useEffect } from "react";
import { Check } from "lucide-react";

const planFeatures = {
  'Starter': [
    'Waterfall enrichment (20+ vendors)',
    'Only charged when valid',
    'API & Integrations',
    'Credit roll-over',
    'Email verification',
    'Chat Support',
  ],
  'Professional': [
    'Waterfall enrichment (20+ vendors)',
    'Only charged when valid',
    'API & Integrations',
    'Credit roll-over',
    'Email & Catch-all verification',
    'Premium Support',
  ],
  'Enterprise': [
    'Waterfall enrichment (20+ vendors)',
    'Only charged when valid',
    'API & Integrations',
    'Credit roll-over',
    'Dedicated Account Manager',
    'Enterprise discounts',
  ],
};

export default function Subscription() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [availablePlans, setAvailablePlans] = useState([]);
  const [currentSubscription, setCurrentSubscription] = useState(null);
  const [loadingPlans, setLoadingPlans] = useState(true);
  const [error, setError] = useState(null);
    const [messageType, setMessageType] = useState("error"); // "error" or "success"
  const [defaultCard, setDefaultCard] = useState(null);
const [loadingPlanId, setLoadingPlanId] = useState(null);



    useEffect(() => {
    const loadRazorpay = async () => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.async = true;
      
      script.onerror = () => {
        showMessage("Failed to load payment gateway. Please refresh the page.", "error");
      };

      document.body.appendChild(script);
      return () => {
        document.body.removeChild(script);
      };
    };

    loadRazorpay();
    fetchPlans();
    fetchDefaultCard();
  }, []);

  const fetchPlans = async () => {
    try {
      setLoadingPlans(true);
      setError(null);
      const token = sessionStorage.getItem("access_token");
      if (!token) throw new Error("Authentication required");
      // Fetch the available plans from the backend
      const response = await fetch(
        `${baseUrl}/subscription/subscription/`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      // If the response is not OK, throw an error
      if (!response.ok) throw new Error("Failed to fetch plans");
      // Parse the JSON response
      const data = await response.json();
      console.log(data);
      // Set the available plans and the current subscription
      setAvailablePlans(data.available_plans);
      setCurrentSubscription(data.current_subscription);
      // localStorage.setItem("credits_subs", data.currentSubscription.subscription_plan.plan_choice.credits);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingPlans(false);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);
  const baseUrl = import.meta.env.VITE_API_BASE_URL;
    const fetchDefaultCard = async () => {
    try {
      const response = await fetch(`${baseUrl}/subscription/`, {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("access_token")}`,
          'Content-Type': 'application/json'
        },
      });
      if (!response.ok) throw new Error("Failed to fetch saved cards");
      
      const data = await response.json();
      console.log("Fetched Saved Cards:", data);
      
      if (data.results && data.results.length > 0) {
        setDefaultCard(data.results[0]);
      }
    } catch (error) {
      console.error("Error fetching saved cards:", error);
      showMessage("Error fetching saved cards.");
    }
  };

  const createSubscription = async (paymentDetails) => {
    try {
      const token = sessionStorage.getItem("access_token");
      if (!token) throw new Error("Authentication required");
      console.log(paymentDetails);
  
      const response = await fetch(
        `${baseUrl}/subscription/subscription/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(paymentDetails),
        }
      );
  
      const data = await response.json();
      if (response.ok) {
        setMessage("Subscription created successfully.");
        fetchPlans(); // refresh UI
        setTimeout(() => {
          window.location.href = "/dashboard/subscription-done"; // Redirect to your desired route
        }, 1000);
      } else {
        setMessage(data.detail || "Failed to create subscription.");
      }
    } catch (error) {
      console.error("Create subscription error:", error);
      setMessage("Error creating subscription.");
    }
  };

  const handleChoosePlan = async (planId) => {
        // if (!defaultCard) {
        //   showMessage("Please add a payment method first.");
        //   return;
        // }
        // else {
        //   console.log("Default Card:", defaultCard);
        // }
          setLoadingPlanId(planId);
    
        setLoading(true);
        showMessage("");
    
        try {
          console.log("Initiating subscription for plan:", planId);
    
          const TOKEN = sessionStorage.getItem("access_token");
          if (!TOKEN) throw new Error("Authentication required");
          
          const response = await fetch(`${baseUrl}/choose_subscription_plan/`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${TOKEN}`,
            },
            body: JSON.stringify({
              plan_id: planId,
              // payment_method_id: defaultCard.id
            }),
          });
    
          const orderData = await response.json();
          console.log("Order Response:", orderData);
    
          if (!response.ok) {
            throw new Error(orderData.error || "Failed to create subscription");
          }
      setLoadingPlanId(planId);
          openRazorpayCheckout(orderData);
        } catch (error) {
          console.error("Subscription error:", error);
          showMessage(error.message || "Failed to process subscription");
          setLoading(false);
        }
      };

        const showMessage = (text, type = 'error') => {
    setMessage(text);
    setMessageType(type);
    if (type === 'success') {
      setTimeout(() => setMessage(''), 5000);
    }
  };
    
    const openRazorpayCheckout = (orderData) => {
    try {
      const options = {
        key: "rzp_test_p57LhwFERfWEWq",
        amount: orderData.amount * 100,
        currency: "INR",  
        name: "SmallBigLeads",
        description: "Subscription Payment",
        order_id: orderData.razorpay_order_id,
        prefill: {
          name: orderData.name || "",
          email: orderData.user_email || "",
          contact: orderData.contact || "",
          method: "card",
        },
        remember_customer: true,
        recurring: true,
        handler: function(response) {
          console.log("Payment successful:", response);
          verifyPayment(response, orderData.subscription_id);
        },
        modal: {
          ondismiss: function() {
            setLoading(false);
            showMessage("Payment cancelled by user", "error");
          },
          confirm_close: true,
          escape: false
        },
        theme: {
          color: "#3399cc"
        }
      };

      const rzp = new window.Razorpay(options);
      
      rzp.on('payment.failed', function(response) {
        console.error('Payment Failed:', response.error);
        showMessage(`Payment failed: ${response.error.description}`, "error");
        setLoading(false);
      });

      rzp.on('payment.error', function(error) {
        console.error('Payment Error:', error);
        showMessage(error.description || 'Payment failed', "error");
        setLoading(false);
      });

      rzp.open();
    } catch (error) {
      console.error("Error opening Razorpay:", error);
      showMessage("Failed to open payment window", "error");
      setLoading(false);
    }
  };

    const verifyPayment = async (response, subscriptionId) => {
    try {
      console.log("Verifying payment with data:", {
        razorpay_payment_id: response.razorpay_payment_id,
        razorpay_order_id: response.razorpay_order_id,
        razorpay_signature: response.razorpay_signature,
        subscription_id: subscriptionId
      });

      const verifyResponse = await fetch(`${baseUrl}/verify_payment/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${sessionStorage.getItem("access_token")}`,
        },
        body: JSON.stringify({
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_order_id: response.razorpay_order_id,
          razorpay_signature: response.razorpay_signature,
          subscription_id: subscriptionId
        }),
      });

      const data = await verifyResponse.json();
      console.log("Verification response:", data);
      
      if (verifyResponse.ok) {
        showMessage("Payment successful! Your subscription is now active.", "success");
        setTimeout(() => {
          window.location.href = "/dashboard/subscription-done"; // Redirect to your desired route
        }, 1000);
        
      } else {
        throw new Error(data.error || "Payment verification failed");
      }
    } catch (error) {
      console.error("Verification error:", error);
      showMessage(error.message || "Payment verification failed", "error");
    } finally {
      setLoading(false);
    }
  };


  if (loadingPlans) {
  <div className="flex items-center justify-center h-96">
    <svg
      className="animate-spin h-20 w-20 text-[#2d327e]"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="11"
        stroke="currentColor"
        strokeWidth="4"
      ></circle>
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v8H4z"
      ></path>
    </svg>
  </div>
  }

  if (error) {
    return <div className="p-6 text-red-600">Error: {error}</div>;
  }

  const freePlan = availablePlans.find((plan) => plan.plan_choice.name === "Free");
  const paidPlans = availablePlans.filter(
    (plan) => plan.plan_choice.name !== "Free"
  );

return (
  <div className="p-4 sm:p-6">
    <h1 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Subscription</h1>

    {/* Current Plan Section */}
    <div className="bg-white p-4 sm:p-6 rounded-lg border border-gray-200 shadow-sm mb-4 sm:mb-6">
      <h2 className="text-md sm:text-lg font-medium mb-3 sm:mb-4">Current Plan</h2>
      <div className="p-3 sm:p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <div className="text-lg sm:text-xl font-medium text-[#2d327e]">
          {currentSubscription
            ? `${currentSubscription.subscription_plan.plan_choice.name} Plan`
            : "Free Plan"
          }
        </div>
        <div className="text-sm sm:text-md text-[#2d327e] mt-1">
          {currentSubscription
            ? `${currentSubscription.subscription_plan.plan_choice.credits} credits remaining`
            : "50 credits remaining"
          }
        </div>
      </div>
    </div>

    {/* Plans Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6">
      {paidPlans.map((plan) => {
        const features = planFeatures[plan.plan_choice.name] || [];
        const isPopular = plan.plan_choice.name === "Professional";
        const isCurrent = plan.plan_choice.id === currentSubscription?.subscription_plan.plan_choice.id;
        
        // Credit handling
        if(currentSubscription) {
          localStorage.setItem("credits_subs", currentSubscription.subscription_plan.plan_choice.credits);
        } else {
          localStorage.setItem("credits_subs", availablePlans[0].plan_choice.credits);
        }

        return (
          <div
            key={plan.id}
            className={`bg-white p-4 sm:p-6 flex flex-col h-full rounded-lg border ${
              isPopular
                ? "border-2 border-blue-900 shadow-md relative"
                : "border-gray-200 shadow-sm"
            }`}
          >
            {isPopular && (
              <div className="absolute top-0 right-0 bg-blue-900 text-white text-xs px-2 py-1 rounded-bl-lg">
                Popular
              </div>
            )}
            
            <div className="text-center mb-3 sm:mb-4">
              <h3 className="text-md sm:text-lg font-medium">{plan.plan_choice.name}</h3>
              <div className="mt-1 sm:mt-2">
                <span className="text-2xl sm:text-3xl font-bold">
                  ₹{plan.plan_choice.price}
                </span>
                <span className="text-gray-500 text-sm sm:text-base">/month</span>
              </div>
            </div>
            
            <div className="mb-4 sm:mb-6 text-sm sm:text-base">
              {plan.plan_choice.description}
            </div>

            <button
              onClick={() => handleChoosePlan(plan.id)}
              disabled={isCurrent || loading}
              className={`w-full px-3 py-2 sm:px-4 sm:py-2 mt-auto rounded-md text-sm sm:text-base ${
                isCurrent
                  ? "bg-gray-300 text-gray-600 cursor-not-allowed border border-blue-900"
                  : isPopular
                  ? "bg-yellow-500 hover:bg-yellow-600 text-[#2d327e] border border-yellow-500 font-bold"
                  : "bg-white hover:bg-gray-50 text-[#2d327e] font-bold border border-blue-900"
              }`}
            >
             {isCurrent
    ? "Current Plan"
    : loadingPlanId === plan.id
    ? (
      <span className="flex items-center justify-center">
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        Processing...
      </span>
    )
    : "Choose Plan"}
            </button>
          </div>
        );
      })}
    </div>

    {message && (
      <div className="mt-3 text-center text-sm text-red-600">{message}</div>
    )}
  </div>
);
}
