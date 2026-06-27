"use client";

import Link from "next/link";
import { useAuth } from "../../context/AuthContext";
import { useRouter } from "next/navigation";

export default function Navbar() {
    const { user, setUser } = useAuth();
    const router = useRouter();

    const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    router.push("/login");
};

    return (
        <nav className="flex justify-between items-center p-4 border-b">

            <h1 className="font-bold text-2xl">
                Connectify
            </h1>

            <div className="flex gap-6">

                <Link href="/">Home</Link>

                {user ? (
                    <>
                        <Link href="/feed">Feed</Link>

                        <span>{user.name}</span>

                       <button
                        onClick={handleLogout}
                         className="text-red-500 hover:text-red-700"
                        >
                          Logout
                       </button>
                    </>
                ) : (
                    <>
                        <Link href="/login">Login</Link>

                        <Link href="/signup">Signup</Link>
                    </>
                )}

            </div>

        </nav>
    );
}