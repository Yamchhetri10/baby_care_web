
// "use client";

// import Link from "next/link";
// import { useState } from "react";

// export default function SignupPage() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//   });

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     console.log("Signup data:", formData);
//     // Add actual signup logic here (e.g., API call)
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50">
//       <div className="w-full max-w-md bg-white p-8 rounded-lg shadow">
//         <h2 className="text-2xl font-bold text-center mb- text-black">Sign Up</h2>

//         <form className="space-y-4" onSubmit={handleSubmit}>
//           <div>
//             <label className="block text-sm font-medium text-black">Full Name</label>
//             <input
//               type="text"
//               name="name"
//               value={formData.name}
//               onChange={handleChange}
//               placeholder="Enter your name"
//               className="w-full mt-1 px-3 py-2 border rounded-md bg-white text-black"
//               required
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-black">Email</label>
//             <input
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               placeholder="Enter your email"
//               className="w-full mt-1 px-3 py-2 border rounded-md bg-white text-black"
//               required
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-black">Password</label>
//             <input
//               type="password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               placeholder="Create a password"
//               className="w-full mt-1 px-3 py-2 border rounded-md bg-white text-black"
//               required
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-blue-800 text-white-800  py-2 rounded-md hover:bg-blue-700 "
//           >
//             Sign Up
//           </button>
//         </form>

//         <p className="text-sm text-center mt-4 text-gray-800">
//           Already have an account?{" "}
//           <Link href="/login" className="text-blue-800 font-medium">
//             Login
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }