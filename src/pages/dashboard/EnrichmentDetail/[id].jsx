// import { useRouter } from "next/router";
// import { useEffect, useState } from "react";

// export default function EnrichmentDetail() {
//   const router = useRouter();
//   const { id } = router.query;
//   const [fileDetails, setFileDetails] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const baseUrl = import.meta.env.VITE_API_BASE_URL;

//   useEffect(() => {
//     if (!id) return;

//     const fetchDetails = async () => {
//       try {
//         const res = await fetch(`${baseUrl}/bulk-enrichment/${id}`, {
//           headers: {
//             Authorization: `Bearer ${sessionStorage.getItem("access_token")}`,
//           },
//         });
//         if (!res.ok) throw new Error("Failed to fetch file details");
//         const data = await res.json();
//         setFileDetails(data);
//       } catch (err) {
//         console.error("Error fetching details:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDetails();
//   }, [id]);

//   if (loading) return <div className="p-6">Loading...</div>;
//   if (!fileDetails) return <div className="p-6 text-red-600">No data found.</div>;

//   return (
//     <div className="p-6">
//       <h1 className="text-xl font-bold mb-4">{fileDetails.file_name}</h1>
//       <p className="text-sm mb-2">Uploaded: {fileDetails.created_at}</p>

//       <div className="grid grid-cols-3 gap-4 my-6">
//         <div className="p-4 border rounded text-center">
//           <p className="text-gray-500">Contacts</p>
//           <p className="text-2xl font-semibold">{fileDetails.contacts || 0}</p>
//         </div>
//         <div className="p-4 border rounded text-center">
//           <p className="text-gray-500">Credits</p>
//           <p className="text-2xl font-semibold">{fileDetails.credits || 0}</p>
//         </div>
//         <div className="p-4 border rounded text-center">
//           <p className="text-gray-500">Email discovery</p>
//           <p className="text-2xl font-semibold">
//             {fileDetails.email_discovery || 0}
//           </p>
//         </div>
//       </div>

//       <table className="w-full border rounded">
//         <thead className="bg-gray-50">
//           <tr>
//             <th className="px-4 py-2 text-left">Name</th>
//             <th className="px-4 py-2 text-left">Company</th>
//             <th className="px-4 py-2 text-left">Email</th>
//             <th className="px-4 py-2 text-left">Workflow</th>
//           </tr>
//         </thead>
//         <tbody>
//           {fileDetails.contacts_list.map((contact, index) => (
//             <tr key={index} className="border-t">
//               <td className="px-4 py-2">{contact.name}</td>
//               <td className="px-4 py-2">{contact.company}</td>
//               <td className="px-4 py-2">
//                 {contact.email_status === "valid" ? (
//                   <span className="text-green-600">{contact.email}</span>
//                 ) : (
//                   <span className="text-red-600 line-through">{contact.email}</span>
//                 )}
//               </td>
//               <td className="px-4 py-2 text-blue-600 cursor-pointer underline">
//                 See Workflow
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }
