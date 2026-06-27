"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../../context/AuthContext";

export default function LoginPage(){

    const router = useRouter();

    const { setUser } = useAuth();

    const [formData, setFormData] = useState({
  email: "",
  password: "",
     });

     const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
    ...formData,
    [e.target.name]: e.target.value,
   });
  };

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  try {
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

  if (data.success) {
  localStorage.setItem("token", data.token);

  setUser(data.user);

  alert("Login Successful");

  router.push("/feed");
}
  } catch (error) {
    console.error(error);
    alert("Something went wrong");
  }
};


return(
        <div className="flex-1 flex items-center justify-center">
            <form 
             onSubmit={handleSubmit}
             className="w-96 p-6 border rounded-lg"
             >
                <h1 className="text-2xl font-bold mb-4">Login</h1>

                    <input 
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email"
                    className="w-full border p-2 mb-3"
                    />

                    <input 
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Password"
                    className="w-full border p-2 mb-3"
                    />

                    <button 
                    type="submit"
                    className="w-full bg-blue-600 text-white p-2 rounded">
                    Login
                    </button>
            </form>
        </div>
    );
}