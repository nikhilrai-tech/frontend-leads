// "use client";

// import { useState } from "react";
// import { ChevronDown, Boxes, Plus, Link2, Trash2, X } from "lucide-react";

// export default function IntegrationsPage() {
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isOpen, setIsOpen] = useState(false);
//   const [selectedIntegration, setSelectedIntegration] = useState(
//     "Select an integration"
//   );

//   const integrations = ["Zapier", "Make", "Pabbly", "Integrately"];

//   const toggleDropdown = () => {
//     setIsOpen(!isOpen);
//   };
//   const baseUrl = import.meta.env.VITE_API_BASE_URL;
//   const selectIntegration = (integration) => {
//     setSelectedIntegration(integration);
//     setIsOpen(false);
//   };

//   return (
//     <div className="w-full mx-auto p-6 space-y-6 ">
//       <div className="flex justify-between items-center">
//         <div className="flex items-center gap-3">
//           <Boxes className="h-8 w-8 text-gray-800" />
//           <h1 className="text-2xl font-semibold text-gray-800">Integrations</h1>
//         </div>

//         <button
//           onClick={() => setIsModalOpen(true)}
//           className=" flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 border border-gray-600 rounded-md"
//         >
//           <Plus className="h-5 w-5" />
//           Connect new integration
//         </button>
//       </div>

//       <p className="text-gray-600">
//         Add your own API credentials from any supported tool to use it in your
//         workflow
//       </p>

//       <div className="space-y-4">
//         <div className="border rounded-lg">
//           <div className="flex flex-rows gap-4 items-center justify-between p-4">
//             <div className="flex items-center gap-80">
//               <span className="font-medium ">zxssa</span>
//               <span className="px-2 py-1 bg-gray-100 rounded text-sm ">
//                 B2B
//               </span>
//               <span className="flex items-center gap-1 text-red-600 text-sm">
//                 <svg
//                   className="h-4 w-4"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeWidth="2"
//                 >
//                   <circle cx="12" cy="12" r="10" />
//                   <path d="M12 8v4M12 16h.01" />
//                 </svg>
//                 Lead sourcing
//               </span>
//             </div>

//             <div className="flex items-center gap-2">
//               <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
//                 <Link2 className="h-5 w-5 text-gray-600" />
//               </button>
//               <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
//                 <Trash2 className="h-5 w-5 text-gray-600" />
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black bg-black/40 border backdrop-blur-sm bg-opacity-50 flex items-center justify-center p-4">
//           <div className="bg-white rounded-xl w-2/3 border border-black">
//             <div className="p-6 space-y-6">
//               <div className="flex items-center justify-between">
//                 <div className="flex items-center gap-3">
//                   <Boxes className="h-6 w-6" />
//                   <h2 className="text-xl font-semibold">
//                     Connect a new integration
//                   </h2>
//                 </div>
//                 <button
//                   onClick={() => setIsModalOpen(false)}
//                   className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
//                 >
//                   <X className="h-5 w-5" />
//                 </button>
//               </div>

//               <div className="space-y-6">
//                 <div className="relative space-y-2">
//                   <label className="block text-lg font-medium">
//                     Select an integration
//                   </label>

//                   <button
//                     className="w-1/4 flex items-center justify-between px-4 py-2 bg-white border border-gray-300 rounded-lg text-left"
//                     onClick={toggleDropdown}
//                   >
//                     <div className="flex items-center gap-2">
//                       <Boxes className="h-5 w-5" />
//                       <span className="text-gray-600">
//                         {selectedIntegration}
//                       </span>
//                     </div>
//                     <ChevronDown className="h-4 w-4" />
//                   </button>

//                   {isOpen && (
//                     <div className="absolute left-0 mt-2 w-1/4 bg-white border border-gray-300 rounded-lg shadow-md">
//                       {integrations.map((integration, index) => (
//                         <button
//                           key={index}
//                           className="w-full px-4 py-2 text-left hover:bg-gray-100"
//                           onClick={() => selectIntegration(integration)}
//                         >
//                           {integration}
//                         </button>
//                       ))}
//                     </div>
//                   )}
//                 </div>

//                 <div className="space-y-2">
//                   <label className="block text-lg font-medium">
//                     Name your integration instance
//                   </label>
//                   <input
//                     type="text"
//                     placeholder="My new integration XYZ"
//                     className="w-full px-4 py-2 border-1 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>

//                 <div className="space-y-2">
//                   <label className="block text-lg font-medium">
//                     Add your API key
//                   </label>
//                   <input
//                     type="password"
//                     placeholder="Very secret API key XXXX-XXXX"
//                     className="w-full px-4 py-2 border-1 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>

//               <div className="flex justify-end">
//                 <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 border border-gray-600 rounded-md">
//                   Add integration
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//     <div className="w-full mx-auto p-6 space-y-6">
//       <div className="flex justify-between items-center mb-4">
        
//  Comming soon
//       </div>
//      </div>
//   );
// }

import { useState, useEffect } from 'react';

const IntegrationsPage = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTime = () => {
      // Using UTC launch date
      const launchDate = new Date(Date.UTC(2025, 5, 7, 0, 0, 0)).getTime(); // Note: month is 0-indexed
      const now = new Date().getTime();
      const distance = launchDate - now;

      if (distance <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      return { days, hours, minutes, seconds };
    };

    // Initial calculation
    setTimeLeft(calculateTime());

    const timer = setInterval(() => {
      const updatedTime = calculateTime();
      setTimeLeft(updatedTime);

      if (
        updatedTime.days === 0 &&
        updatedTime.hours === 0 &&
        updatedTime.minutes === 0 &&
        updatedTime.seconds === 0
      ) {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 mb-8">
            Something Amazing is Coming
          </h2>
          <p className="text-xl text-black mb-12">
            We're working hard to bring you a revolutionary experience!
          </p>

          {/* <div className="flex justify-center gap-8 mb-16">
            {Object.entries(timeLeft).map(([unit, value]) => (
              <div
                key={unit}
                className="bg-blue bg-opacity-10 p-6 rounded-lg backdrop-blur-sm"
              >
                <div className="text-4xl font-bold mb-2 text-indigo-600">
                  {String(value).padStart(2, '0')}
                </div>
                <div className="text-sm uppercase tracking-wide text-gray-600">
                  {unit}
                </div>
              </div>
            ))}
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default IntegrationsPage;
