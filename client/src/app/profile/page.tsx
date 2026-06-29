"use client";
import { useAuth } from "../../../context/AuthContext";
import { useState, useEffect } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function ProfilePage() {
    const { setUser } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    headline: "",
    bio: "",
    location: "",
    company: "",
    college: "",
    skills: "",
  });
  const [loading, setLoading] = useState(true);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
  e: React.FormEvent<HTMLFormElement>
) => {
  e.preventDefault();

  try {
    const token = localStorage.getItem("token");

    const res = await fetch(
      "http://localhost:5000/api/auth/profile",
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          skills: formData.skills
            .split(",")
            .map((skill) => skill.trim()),
        }),
      }
    );

    const data = await res.json();

    if (data.success) {
      setUser(data.user);

      alert("Profile Updated Successfully");
    } else {
      alert(data.message);
    }
  } catch (error) {
    console.error(error);
    alert("Something went wrong");
  }
};

 useEffect(() => {

    const fetchProfile = async () => {

        setLoading(true);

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

                setFormData({
                    name: data.user.name || "",
                    headline: data.user.headline || "",
                    bio: data.user.bio || "",
                    location: data.user.location || "",
                    company: data.user.company || "",
                    college: data.user.college || "",
                    skills: data.user.skills.join(", "),
                });

            }

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);

        }

    };

    fetchProfile();

}, []);


if (loading) {
    return (
        <ProtectedRoute>
            <div className="flex justify-center items-center h-[80vh]">
                <h1 className="text-2xl font-bold">
                    Loading...
                </h1>
            </div>
        </ProtectedRoute>
    );
}
  return (
    <ProtectedRoute>
      <div className="max-w-2xl mx-auto p-8">

        <h1 className="text-3xl font-bold mb-8">
          My Profile
        </h1>

        <form
  onSubmit={handleSubmit}
  className="space-y-5"
>

          <div>
            <label className="block mb-2 font-semibold">
              Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border p-3 rounded"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              Headline
            </label>

            <input
              type="text"
              name="headline"
              value={formData.headline}
              onChange={handleChange}
              className="w-full border p-3 rounded"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              Bio
            </label>

            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              rows={4}
              className="w-full border p-3 rounded"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              Location
            </label>

            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="w-full border p-3 rounded"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              Company
            </label>

            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              className="w-full border p-3 rounded"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              College
            </label>

            <input
              type="text"
              name="college"
              value={formData.college}
              onChange={handleChange}
              className="w-full border p-3 rounded"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              Skills (comma separated)
            </label>

            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              className="w-full border p-3 rounded"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700"
          >
            Save Changes
          </button>

        </form>

      </div>
    </ProtectedRoute>
  );
}