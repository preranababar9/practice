// "use client";
// import Image from "next/image";
// import React from "react";

// export default function Home() {

//   interface IFormData {
//   username: string;
//   phone: string;
//   email: string;
//   country: string;
//   hobbies: string[];
//   enjoying: boolean;
//   message: string;
// };

// document.cookie = "name=prerana";
//   const [formData, setFormData] = React.useState<IFormData>({
//     username: "",
//     phone: "",
//     email: "",
//     country: "",
//     hobbies: [],
//     enjoying: false,
//     message: "",
//   });

// // const handleChange = (
// //   e: React.ChangeEvent<
// //     HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
// //   >
// // ) => { 
// //   const { name, type } = e.target;

// //   // ✅ MULTI SELECT HANDLING
// //   if (name === "hobbies") {
// //     const selectedOptions = Array.from(
// //       (e.target as HTMLSelectElement).selectedOptions,
// //       (option) => option.value
// //     );

// //     setFormData((prev) => ({
// //       ...prev,
// //       hobbies: selectedOptions,
// //     }));
// //     return;
// //   }

// //   // ✅ CHECKBOX
// //   if (type === "checkbox") {
// //     const checked = (e.target as HTMLInputElement).checked;
// //     setFormData((prev) => ({ ...prev, [name]: checked }));
// //     return;
// //   }

// //   // ✅ NORMAL INPUTS
// //   const value = (e.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement).value;
// //   setFormData((prev) => ({ ...prev, [name]: value }));
// // };


//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();

//     alert("Form submitted successfully!");

//     // check if all required fields are filled
//     const { username, phone, email, country, message } = formData;
//     if (!username || !phone || !email || !country || !message) {
//       alert("Please fill all required fields.");
//       return;
//     }

//     localStorage.setItem("formData", JSON.stringify(formData));
//     sessionStorage.setItem("formData", JSON.stringify(formData));

//     // Reset form
//     setFormData({
//       username: "",
//       phone: "",
//       email: "",
//       country: "",
//       hobbies: [],
//       enjoying: false,
//       message: "",
//     });
//     console.log(formData);
    


//   };

//   return (
//     <div className="my-auto w-full h-full flex flex-col p-10 justify-center items-center gap-5">

//       <form onSubmit={handleSubmit} className="space-y-3">
//         <div className="grid grid-cols-2 gap-5">
//           {/* name  */}
//           <div className="flex flex-col gap-2">
//             <label htmlFor="username">Username:</label>
//             <input
//               type="text"
//               id="username"
//               name="username"
//               value={formData.username}
//               onChange={(e) => setFormData((prev) => ({...prev, username:e.target.value}))}
//               className="border border-black outline-none p-1.5 rounded-lg"
//             />
//           </div>

//           {/* phone  */}
//           <div className="flex flex-col gap-2">
//             <label htmlFor="phone">Phone Number:</label>
//             <input
//               type="tel"
//               id="phone"
//               name="phone"
//               value={formData.phone}
//               onChange={(e) => setFormData((prev) => ({...prev, phone:e.target.value}))}
//               className="border border-black outline-none p-1.5 rounded-lg"
//             />
//           </div>
//         </div>

//         {/* email  */}
//         <div className="flex flex-col gap-2">
//           <label htmlFor="email">Email:</label>
//           <input
//             type="email"
//             id="email"
//             name="email"
//             value={formData.email}
//             onChange={(e) => setFormData((prev) => ({...prev, email: e.target.value}))}
//             className="border border-black outline-none p-1.5 rounded-lg"
//           />
//         </div>

//         <div className="grid grid-cols-2 gap-5">
//           {/* single select dropdown  */}
//           <div className="flex flex-col gap-2">
//             <label htmlFor="country">Country:</label>
//             <select
//               id="country"
//               name="country"
//               value={formData.country}
//               onChange={(e) => setFormData((prev) => ({...prev, country:e.target.value}))}
//               className="border border-black outline-none p-2 rounded-lg"
//             >
//               <option value="usa">USA</option>
//               <option value="canada">Canada</option>
//               <option value="uk">UK</option>
//               <option value="australia">Australia</option>
//             </select>
//           </div>

//           {/* multiple select dropdown */}
//           <div className="flex flex-col gap-2">
//             <label htmlFor="hobbies">Hobbies:</label>
//             <select
//               id="hobbies"
//               name="hobbies"
//               value={formData.hobbies}
//               // onChange={(e) => setFormData((prev) => ({...prev, hobbies:e.target.checked}))}
//               multiple
//               className="border border-black outline-none p-2 rounded-lg"
//             >
//               <option value="reading">Reading</option>
//               <option value="traveling">Traveling</option>
//               <option value="gaming">Gaming</option>
//               <option value="cooking">Cooking</option>
//             </select>
//           </div>
//         </div>

//         {/* boolean  */}
//         <div className="flex gap-3 items-center">
//           <label className="flex items-center gap-3 cursor-pointer">
//             <span>Are you enjoying?</span>
//             <div className="relative">
//               <input
//                 type="checkbox"
//                 id="enjoying"
//                 name="enjoying"
//                 checked={formData.enjoying}
//                 onChange={(e) => setFormData((prev) => ({...prev, enjoying:e.target.checked}))}
//                 className="peer sr-only"
//               />
//               <div className="w-11 h-6 bg-gray-300 rounded-full peer-checked:bg-blue-500 transition-colors"></div>
//               <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full peer-checked:translate-x-5 transition-transform"></div>
//             </div>
//           </label>
//         </div>

//         {/* message  */}
//         <div className="flex flex-col gap-2">
//           <label htmlFor="message">Message:</label>
//           <textarea
//             id="message"
//             name="message"
//             value={formData.message}
//             onChange={(e) => setFormData((prev) => ({...prev, message:e.target.value}))}
//             className="border border-black outline-none p-1.5 rounded-lg"
//           ></textarea>
//         </div>

//         <button className="bg-blue-400 hover:bg-blue-500 text-white rounded-2xl p-2 cursor-pointer w-full">
//           Submit
//         </button>
//       </form>
//     </div>
//   );
// }

import React from 'react'

const page = () => {
  return (
    <div>page</div>
  )
}

export default page