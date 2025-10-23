import React, { useEffect, useState } from "react";
import axios from "axios";
import API from "../api";
import Swal from "sweetalert2";

const HeroSection = () => {
  const [hero, setHero] = useState(null);
  const [form, setForm] = useState({ name: "", about: "", imageUrl: "" });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch hero
  const fetchHero = async () => {
    try {
      const res = await axios.get(`${API}/api/hero/show`, { withCredentials: true });
      const h = res.data?.data?.[0] || null;
      setHero(h);
      setForm({
        name: h?.name || "",
        about: h?.hero_about || "",
        imageUrl: h?.imgUrl || "",
      });
    } catch {
      setHero(null);
    }
  };

  useEffect(() => { fetchHero(); }, []);

  // Build FormData
  const buildForm = () => {
    const fd = new FormData();
    fd.append("name", form.name);
    fd.append("hero_about", form.about);
    if (file) fd.append("imgUrl", file);
    else if (form.imageUrl) fd.append("imgUrl", form.imageUrl);
    return fd;
  };

  // Save / Update
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = buildForm();
      if (hero) {
        await axios.put(`${API}/api/hero/update`, fd, { withCredentials: true });
        Swal.fire("Updated", "Hero updated successfully", "success");
      } else {
        await axios.post(`${API}/api/hero/add`, fd, { withCredentials: true });
        Swal.fire("Saved", "Hero created successfully", "success");
        window.location.href = "/build";
      }
      fetchHero();
      setFile(null);
    } catch (err) {
      Swal.fire("Error", err.response?.data?.message || "Failed", "error");
    } finally {
      setLoading(false);
    }
  };

  const previewSrc = file ? URL.createObjectURL(file) : form.imageUrl;

  return (
    <section className="p-6 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-black">
      <h2 className="text-xl font-semibold mb-6 text-gray-900 dark:text-gray-100">Hero Section</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Preview */}
        <div className="col-span-1">
          {previewSrc ? (
            <img
              src={previewSrc}
              alt="Preview"
              className="w-full h-64 object-cover rounded-lg border border-gray-300 dark:border-gray-700"
            />
          ) : (
            <div className="w-full h-64 flex items-center justify-center rounded-lg border border-dashed border-gray-300 dark:border-gray-700 text-gray-400 dark:text-gray-500">
              No Image
            </div>
          )}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="col-span-2 space-y-5">
          {/* Name */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-800 dark:text-gray-200">Name</label>
            <input
              value={form.name}
              onChange={(e)=>setForm({ ...form, name: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
              placeholder="Enter hero name"
            />
          </div>

          {/* About */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-800 dark:text-gray-200">About</label>
            <textarea
              value={form.about}
              onChange={(e)=>setForm({ ...form, about: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
              rows={3}
              placeholder="Short description"
            />
          </div>

          {/* Image URL */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-800 dark:text-gray-200">Image URL</label>
            <input
              value={form.imageUrl}
              onChange={(e)=>setForm({ ...form, imageUrl: e.target.value })}
              placeholder="https://example.com/image.jpg"
              className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
            />
          </div>

          {/* OR Divider */}
          <div className="flex items-center gap-3">
            <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
            <span className="text-xs text-gray-500 dark:text-gray-400">OR</span>
            <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
          </div>

          {/* File Upload */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-800 dark:text-gray-200">Upload File</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e)=>setFile(e.target.files?.[0] || null)}
              className="block w-full text-sm text-gray-700 dark:text-gray-300 
                         file:mr-4 file:py-2 file:px-4
                         file:rounded-lg file:border-0
                         file:text-sm file:font-medium
                         file:bg-gray-600 file:text-white
                         dark:file:bg-gray-200 dark:file:text-black
                         hover:file:bg-gray-700 dark:hover:file:bg-gray-300"
            />
          </div>

          {/* Submit */}
          <button
            disabled={loading}
            className="px-4 py-2 rounded-lg bg-black text-white dark:bg-white dark:text-black disabled:opacity-50"
          >
            {loading ? "Saving..." : hero ? "Update Hero" : "Create Hero"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default HeroSection;
