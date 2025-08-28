"use client"

import { useEffect, useState } from "react"
import Subscription from "./Subscription"
import { 
  CheckBadgeIcon,
  CurrencyDollarIcon,
  ArrowPathIcon,
  ClockIcon,
  XCircleIcon,
  BanknotesIcon,
  DocumentChartBarIcon,
  TrophyIcon
} from "@heroicons/react/24/outline"

export default function SubscriptionPage() {
 const [showCancelModal, setShowCancelModal] = useState(false)
const [subscriptionData, setSubscriptionData] = useState(null)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const baseUrl = import.meta.env.VITE_API_BASE_URL

  const fetchSubscription = async () => {
  try {
    const response = await fetch(`${baseUrl}/subscription/subscription`, {
      headers: {
        Authorization: `Bearer ${sessionStorage.getItem("access_token")}`,
      },
    });
    if (!response.ok) {
      throw new Error("Failed to fetch subscription data");
    }
    const data = await response.json();
    setSubscriptionData(data.current_subscription);
  } catch (error) {
    setError(error.message || "Something went wrong");
  } finally {
    setLoading(false);
  }
};



  useEffect(() => {
    fetchSubscription()
  }, [])

const handleUpgradeClick = () => {
  window.location.href = "/dashboard/subscription"
}

  if (loading)
  return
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
  // if (error) return <div className="p-6 text-red-600">Error: {error}</div>
  // if (!subscriptionData) return <div className="p-6">No subscription found</div>
  if (!subscriptionData) return <Subscription/>

  const plan = subscriptionData.subscription_plan.plan_choice
  const nextBillingDate = new Date(subscriptionData.next_billing_date).toLocaleDateString()
  const startDate = new Date(subscriptionData.start_date).toLocaleDateString()
  const endDate = new Date(subscriptionData.end_date).toLocaleDateString()
  const id = subscriptionData.id
  // const id = subscriptionData.subscription_plan.id


const cencleSubs = async () => {
  try {
    const response = await fetch(`${baseUrl}/subscription/subscription/cancel/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${sessionStorage.getItem("access_token")}`,
      },
      body: JSON.stringify({
        subscription_id: id,
        reason: "User requested cancellation"
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to cancel subscription");
    }
     console.log("Subscription canceled successfully");

    // 🔄 Refresh subscription data
    await fetchSubscription();

    // ❌ Close modal
    setShowCancelModal(false);

  } catch (error) {
    setError(error.message || "Something went wrong");
  }
};

  if (!subscriptionData) return <Subscription/>

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-200">
        <div className="p-3 bg-indigo-100 rounded-lg shadow-sm">
          <BanknotesIcon className="w-8 h-8 text-[#2d327e]" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Subscription Management</h1>
          <p className="text-gray-500 mt-1">Manage your plan and billing information</p>
        </div>
      </div>

      {/* Current Plan Card */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border border-gray-100">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
          <div className="mb-4 md:mb-0">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <CheckBadgeIcon className="w-6 h-6 text-green-700" />
              {plan.name} Plan
              <span className="text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full ml-2">
                Active
              </span>
            </h2>
            <p className="text-gray-600 mt-2">
            {plan.credits} credits/mo
            </p>
          </div>
          <button 
            onClick={() => setShowCancelModal(true)}
            className="px-4 py-2 bg-red-50 text-red-700 hover:bg-red-100 rounded-lg font-medium transition-colors flex items-center gap-2"
          >
            <XCircleIcon className="w-5 h-5" />
            Cancel Subscription
          </button>
        </div>

        {/* Plan Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3 mb-3">
              <CurrencyDollarIcon className="w-6 h-6 text-[#2d327e]" />
              <h3 className="font-medium">Billing</h3>
            </div>
            <dl className="space-y-2">
              <div className="flex justify-between">
                <dt className="text-gray-600">Price:</dt>
                <dd className="font-medium">₹{plan.final_price}/mo</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-600">Start Date:</dt>
                <dd className="font-medium">{startDate}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-600">Next Billing Date:</dt>
                <dd className="font-medium">{nextBillingDate}</dd>
              </div>
            </dl>
          </div>

          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3 mb-3">
              <ArrowPathIcon className="w-6 h-6 text-[#2d327e]" />
              <h3 className="font-medium">Credits</h3>
            </div>
            <dl className="space-y-2">
              <div className="flex justify-between">
                <dt className="text-gray-600">Monthly:</dt>
                <dd className="font-medium">{plan.credits}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-600">Rollover:</dt>
                <dd className="font-medium">Up to {plan.credits}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-600">Status:</dt>
                <dd className="font-medium text-green-700">Active</dd>
              </div>
            </dl>
          </div>

          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3 mb-3">
              <DocumentChartBarIcon className="w-6 h-6 text-[#2d327e]" />
              <h3 className="font-medium">Usage</h3>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Credits used:</span>
                <span className="font-medium">32 / {plan.credits}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-900 h-2 rounded-full" 
                  style={{ width: `${(32 / plan.credits) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Upgrade Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-4 mb-4">
            <TrophyIcon className="w-8 h-8 text-[#2d327e]" />
            <h3 className="text-xl font-semibold">Upgrade Your Plan</h3>
          </div>
          <p className="text-gray-600 mb-6">
            Get more credits and advanced features with our premium plans.
          </p>
          <button onClick={handleUpgradeClick} className="w-full py-3 bg-blue-900 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors">
            View Upgrade Options
          </button>
        </div>

        <div className="bg-yellow-50 rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-4 mb-4">
            <ClockIcon className="w-8 h-8 text-amber-600" />
            <h3 className="text-xl font-semibold">Credit Top-Up</h3>
          </div>
          <p className="text-gray-600 mb-6">
            Need extra credits? Purchase additional credits anytime.
          </p>
          <button style={{ backgroundColor: '#Fdcf16' }} onClick={handleUpgradeClick}  className="w-full py-3 hover:bg-amber-600 text-[#2d327e] rounded-lg font-medium transition-colors">
            Buy Additional Credits
          </button>
        </div>
      </div>

      {/* Cancel Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Cancel Subscription</h2>
              <button
                onClick={() => setShowCancelModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <XCircleIcon className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-6">
              <div className="bg-red-50 p-4 rounded-lg">
                <h3 className="text-red-700 font-medium flex items-center gap-2">
                  <XCircleIcon className="w-5 h-5" />
                  What you'll lose:
                </h3>
                <ul className="list-disc pl-6 mt-2 text-red-700 space-y-2">
                  <li>Immediate access to remaining credits</li>
                  <li>Auto-renewal of your subscription</li>
                  <li>Premium support features</li>
                </ul>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="text-green-700 font-medium flex items-center gap-2">
                  <CheckBadgeIcon className="w-5 h-5" />
                  What you'll keep:
                </h3>
                <ul className="list-disc pl-6 mt-2 text-green-700 space-y-2">
                  <li>Access to previous enrichments (30 days)</li>
                  <li>Account and billing history</li>
                  <li>Ability to reactivate anytime</li>
                </ul>
              </div>

              <button
                onClick={cencleSubs}
                className="w-full py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors"
              >
                Confirm Cancellation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}



// "use client"

// import { useEffect, useState } from "react"
// import Subscription from "./Subscription"

// export default function SubscriptionPage() {
//   const [showCancelModal, setShowCancelModal] = useState(false)
// const [subscriptionData, setSubscriptionData] = useState(null)

//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState(null)

//   const baseUrl = import.meta.env.VITE_API_BASE_URL

//   const fetchSubscription = async () => {
//   try {
//     const response = await fetch(`${baseUrl}/subscription/subscription`, {
//       headers: {
//         Authorization: `Bearer ${sessionStorage.getItem("access_token")}`,
//       },
//     });
//     if (!response.ok) {
//       throw new Error("Failed to fetch subscription data");
//     }
//     const data = await response.json();
//     setSubscriptionData(data.current_subscription);
//   } catch (error) {
//     setError(error.message || "Something went wrong");
//   } finally {
//     setLoading(false);
//   }
// };


//   useEffect(() => {
//     fetchSubscription()
//   }, [])

//   if (loading)
//   return
//   <div className="flex items-center justify-center h-96">
//     <svg
//       className="animate-spin h-20 w-20 text-[#2d327e]"
//       xmlns="http://www.w3.org/2000/svg"
//       fill="none"
//       viewBox="0 0 24 24"
//     >
//       <circle
//         className="opacity-25"
//         cx="12"
//         cy="12"
//         r="11"
//         stroke="currentColor"
//         strokeWidth="4"
//       ></circle>
//       <path
//         className="opacity-75"
//         fill="currentColor"
//         d="M4 12a8 8 0 018-8v8H4z"
//       ></path>
//     </svg>
//   </div>
//   // if (error) return <div className="p-6 text-red-600">Error: {error}</div>
//   // if (!subscriptionData) return <div className="p-6">No subscription found</div>
//   if (!subscriptionData) return <Subscription/>

//   const plan = subscriptionData.subscription_plan.plan_choice
//   const nextBillingDate = new Date(subscriptionData.next_billing_date).toLocaleDateString()
//   const startDate = new Date(subscriptionData.start_date).toLocaleDateString()
//   const endDate = new Date(subscriptionData.end_date).toLocaleDateString()
//   const id = subscriptionData.id
//   // const id = subscriptionData.subscription_plan.id


// const cencleSubs = async () => {
//   try {
//     const response = await fetch(`${baseUrl}/subscription/subscription/cancel/`, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${sessionStorage.getItem("access_token")}`,
//       },
//       body: JSON.stringify({
//         subscription_id: id,
//         reason: "User requested cancellation"
//       }),
//     });

//     if (!response.ok) {
//       throw new Error("Failed to cancel subscription");
//     }

//     console.log("Subscription canceled successfully");

//     // 🔄 Refresh subscription data
//     await fetchSubscription();

//     // ❌ Close modal
//     setShowCancelModal(false);

//   } catch (error) {
//     setError(error.message || "Something went wrong");
//   }
// };



//   return (
//     <div className="p-6 font-sans">
//       {/* Header */}
//       <div className="flex items-center gap-3 mb-8">
//         <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
//           <svg xmlns="http://www.w3.org/2000/svg" className="text-[#2d327e]" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
//             <path d="M4 9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H4z" />
//             <path d="M8 21h8" />
//             <path d="M12 17v4" />
//             <path d="M5 17a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5z" />
//           </svg>
//         </div>
//         <h1 className="text-3xl font-medium text-gray-800">Subscription</h1>
//       </div>

//       {/* Current subscription */}
//       <h2 className="text-lg font-medium text-gray-700 mb-4">Current subscription</h2>
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
//         {/* Subscription Plan */}
//         <div className="border border-gray-600 rounded-lg p-5">
//           <h3 className="text-xl font-medium mb-3">{plan.name} Plan</h3>
//           <div className="space-y-1 mb-4">
//             <p className="text-gray-600">Monthly credits: {plan.credits}</p>
//             <p className="text-gray-600">₹{plan.final_price} per {plan.duration_days} days</p>
//             <p className="text-gray-600">Start date: {startDate}</p>
//             <p className="text-gray-600">Next billing: {nextBillingDate}</p>
//             <p className="text-gray-600">Payment status: {subscriptionData.payment_status}</p>
//           </div>
//         </div>

//         {/* Bigger plan */}
//         <div className="border border-gray-600 bg-gray-50 rounded-lg p-5">
//           <h3 className="text-xl font-medium mb-2">Need a bigger plan?</h3>
//           <p className="text-gray-600 mb-6">
//             Upgrade your plan and get more monthly credits to grow your pipeline.
//           </p>
//           <button className="w-full py-2.5 border border-purple-600 rounded-lg text-purple-700 font-medium">
//             Upgrade subscription now
//           </button>
//         </div>

//         {/* Top up */}
//         <div className="border border-gray-600 bg-gray-50 rounded-lg p-5">
//           <h3 className="text-xl font-medium mb-2">Top up</h3>
//           <p className="text-gray-600 mb-6">
//             Buy a 1,000 credit boost for ₹600 before your next renewal.
//           </p>
//           <button className="w-full py-2.5 border border-purple-600 rounded-lg text-purple-700 font-medium">
//             Buy 1K credits top up
//           </button>
//         </div>
//       </div>

//       {/* Subscription Status */}
//       <h2 className="text-lg font-medium text-gray-700 mb-4">Subscription Status</h2>
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
//         {/* Status */}
//         <div className="border border-gray-600 rounded-lg p-5">
//           <h3 className="text-xl font-medium mb-4">Status</h3>
//           <div className="flex items-center gap-2 mb-3">
//             <div className="w-5 h-5 rounded-full border-2 border-teal-400 flex items-center justify-center">
//               <div className="w-2.5 h-2.5 bg-teal-400 rounded-full"></div>
//             </div>
//             <span className="text-gray-600">{subscriptionData.is_active ? "Active" : "Inactive"}</span>
//           </div>
//           <button
//             className="text-[#2d327e] font-medium"
//             onClick={()=>cencleSubs(subscriptionData.id)}
//           >
//             Cancel
//           </button>
//         </div>

//         {/* Next credits renewal */}
//         <div className="border border-gray-600 rounded-lg p-5">
//           <h3 className="text-xl font-medium mb-3">Next credits renewal</h3>
//           <p className="text-gray-600">On {nextBillingDate} you will get {plan.credits} credits</p>
//         </div>

//         {/* Credits roll-over */}
//         <div className="border border-gray-600 rounded-lg p-5">
//           <h3 className="text-xl font-medium mb-3">Credits roll-over</h3>
//           <p className="text-gray-600">{plan.credits} of your credits will roll over (if unused)</p>
//         </div>
//       </div>

//       {/* Cancel Subscription Modal */}
//       {showCancelModal && (
//         <div className="fixed inset-0 bg-black/40 border backdrop-blur-sm bg-opacity-50 flex items-center justify-center p-4 z-50">
//           <div className="bg-white rounded-xl max-w-2xl w-full p-6">
//             <div className="flex justify-between items-center mb-6">
//               <h2 className="text-2xl font-bold text-gray-800">{plan.name} Plan</h2>
//               <button
//                 onClick={() => setShowCancelModal(false)}
//                 className="text-gray-500 ml-auto hover:text-gray-700"
//               >
//                 ✕
//               </button>
//             </div>

//             <div className="space-y-6 border border-black-600 rounded-lg p-5">
//               <p className="text-gray-600 text-xl mb-4">
//                 By cancelling your subscription you will:
//               </p>
//               <div className="space-y-3">
//                 <label className="flex items-center gap-2">
//                   <input type="checkbox" className="w-4 h-4" />
//                   <span>Immediately lose your remaining credits</span>
//                 </label>
//                 <label className="flex items-center gap-2">
//                   <input type="checkbox" checked readOnly className="w-4 h-4" />
//                   <span>Keep access to existing enrichments for 30 days</span>
//                 </label>
//                 <label className="flex items-center gap-2">
//                   <input type="checkbox" checked readOnly className="w-4 h-4" />
//                   <span>Access your account & invoices</span>
//                 </label>
//                 <label className="flex items-center gap-2">
//                   <input type="checkbox" checked readOnly className="w-4 h-4" />
//                   <span>No further charges</span>
//                 </label>
//               </div>
//             </div>

//             <div className="pt-4">
//               <button className="w-full py-2 px-2 bg-red-100 text-red-600 rounded-lg font-medium hover:bg-red-200">
//                 Cancel my subscription
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

