"use client"

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function FeedPage(){
   interface User {
  _id: string;
  name: string;
  email: string;
}

const [user, setUser] = useState<User | null>(null);


    useEffect(() => {

    const fetchProfile = async () => {

        try {

            const token = localStorage.getItem("token");

            const res = await fetch(
                "http://localhost:5000/api/auth/profile",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await res.json();

            if (data.success) {
                setUser(data.user);
            }

        } catch (error) {
            console.log(error);
        }
    };

    fetchProfile();

    }, []);
    return (
        <ProtectedRoute>
            <div className="p-10">

             <h1 className="text-3xl font-bold">
               Welcome {user?.name}
             </h1>

             <p className="text-gray-500">
             {user?.email}
             </p>

           </div>
        </ProtectedRoute>
    );
}