"use client";
import { useRouter } from "next/navigation";
import React from "react";

const page = () => {
   const router = useRouter();
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    password: "",
    phoneNumber: "",
    age: "",
  });

  const [isLoading, setIsLoading] = React.useState(false);
  const [message, setMessage] = React.useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("=== FORM SUBMITTED ===");
    console.log("Form data:", formData);  

    setIsLoading(true);
    setMessage("");

    try {
      console.log("1. Sending fetch request to /api/signup...");
      const response = await fetch("/api/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          age: Number(formData.age),
        }),
      });

      const data = await response.json();
      console.log("3. Response data:", data);
      router.push("/users")

      if (response.ok) {
        console.log("4. Signup successful!");
        setMessage("Signup successful!");
        setFormData({ name: "", email: "", password: "", phoneNumber: "", age: "" });
      } else {
        console.log("4. Signup failed:", data.error);
        setMessage(data.error || "Signup failed");
      }
    } catch (error) {
      console.error("=== FETCH ERROR ===");
      console.error("Error:", error);
      setMessage("Something went wrong");
    } finally {
      console.log("5. Setting isLoading to false");
      setIsLoading(false);
    }
  };

  return (
    <div className="m-auto p-20">
      <h3 className="text-center text-3xl">Please Signup</h3>

      {message && (
        <p className={`text-center mt-4 ${message.includes("successful") ? "text-green-500" : "text-red-500"}`}>
          {message}
        </p>
      )}

      <form className="w-1/3 mx-auto space-y-3" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-1">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            name="name"
            id="name"
            className="input"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            id="email"
            value={formData.email}
            className="input"
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            id="password"
            className="input"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            required
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="phoneNumber">Phone Number</label>
          <input
            type="tel"
            name="phoneNumber"
            id="phoneNumber"
            className="input"
            value={formData.phoneNumber}
            onChange={(e) =>
              setFormData({ ...formData, phoneNumber: e.target.value })
            }
            required
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="age">Age</label>
          <input
            type="number"
            name="age"
            id="age"
            className="input"
            value={formData.age}
            onChange={(e) =>
              setFormData({ ...formData, age: e.target.value })
            }
            required
          />
        </div>

        <button type="submit" className="bg-blue-400 mt-5 hover:bg-blue-500 text-white rounded-2xl p-2 cursor-pointer w-full">
          {isLoading ? "Signing up..." : "Signup"}
        </button>
      </form>
    </div>
  );
};

export default page;
