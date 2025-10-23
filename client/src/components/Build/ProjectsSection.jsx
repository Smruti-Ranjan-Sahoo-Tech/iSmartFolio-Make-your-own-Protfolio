import React, { useEffect, useState } from "react"
import axios from "axios"
import API from "../api"
import Swal from "sweetalert2"

const empty = {
  p_imgUrl: "",
  p_title: "",
  p_description: "",
  p_technologies: "",
  p_livePreview: "",
  p_viewCoads: ""
}

const ProjectsSection = () => {
  const [projects, setProjects] = useState([])
  const [form, setForm] = useState(empty)
  const [imageFile, setImageFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [isUpdate, setIsUpdate] = useState(false)

  const fetchProjects = async () => {
    try {
      const res = await axios.get(`${API}/api/project/show`, {
        withCredentials: true
      })
      setProjects(res.data?.data?.project || [])
    } catch {
      setProjects([])
    }
  }

  useEffect(() => {
    fetchProjects()
  }, [])

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const fd = new FormData()
      if (imageFile) fd.append("p_imgUrl", imageFile)
      else if (form.p_imgUrl) fd.append("p_imgUrl", form.p_imgUrl)
      fd.append("p_title", form.p_title)
      fd.append("p_description", form.p_description)
      fd.append("p_livePreview", form.p_livePreview)
      fd.append("p_viewCoads", form.p_viewCoads)
      fd.append("p_technologies", form.p_technologies)

      if (isUpdate) {
        await axios.put(`${API}/api/project/update/${isUpdate}`, fd, {
          withCredentials: true
        })
        Swal.fire("Updated", "Project updated successfully", "success")
      } else {
        await axios.post(`${API}/api/project/add`, fd, {
          withCredentials: true
        })
        Swal.fire("Added", "Project added successfully", "success")
      }

      setForm(empty)
      setImageFile(null)
      setIsUpdate(false)
      fetchProjects()
    } catch (error) {
      Swal.fire(
        "Error",
        error.response?.data?.message || "Something went wrong",
        "error"
      )
    } finally {
      setLoading(false)
    }
  }

  const onDelete = async (id) => {
    const { isConfirmed } = await Swal.fire({
      title: "Delete?",
      text: "Remove this project",
      icon: "warning",
      showCancelButton: true
    })
    if (!isConfirmed) return

    try {
      await axios.delete(`${API}/api/project/delete/${id}`, {
        withCredentials: true
      })
      fetchProjects()
    } catch (error) {
      Swal.fire(
        "Error",
        error.response?.data?.message || "Failed to delete project",
        "error"
      )
    }
  }

  const onEdit = (project) => {
    setForm({
      ...project,
      p_technologies: (project.p_technologies || []).join(", ")
    })
    setImageFile(null)
    setIsUpdate(project._id)
  }

  return (
    <section className="rounded-2xl bg-white dark:bg-black shadow-sm ring-1 ring-gray-200 dark:ring-gray-800 p-6">
      <h2 className="text-xl font-semibold text-black dark:text-white mb-4">Projects</h2>

      <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="flex gap-3 items-center">
  {/* Image URL input */}
  <div className="flex-[3]">
    <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">
      Image URL
    </label>
    <input
      value={form.p_imgUrl}
      onChange={(e) => setForm({ ...form, p_imgUrl: e.target.value })}
      className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 
                 bg-white dark:bg-gray-900 text-black dark:text-white"
    />
  </div>

  {/* OR text */}
  <div className="flex items-center justify-center">
    <span className="text-gray-700 dark:text-gray-300 mt-4 sm:text-sm text-[10px]">OR</span>
  </div>

  {/* File Upload input */}
  <div className="flex-[1]">
    <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">
      Upload Icon
    </label>
    <input
      type="file"
      accept="image/*"
      onChange={(e) => setImageFile(e.target.files?.[0] || null)}
      className="block w-full text-sm text-gray-700 dark:text-gray-300 
                 file:mr-3 file:py-2 file:px-4 
                 file:rounded-lg file:border-0 
                 file:text-sm file:font-semibold 
                 file:bg-gray-600 file:text-white 
                 hover:file:bg-gray-800 
                 dark:file:bg-gray-200 dark:file:text-black dark:hover:file:bg-gray-300"
    />
  </div>
</div>


        <div>
          <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">Title</label>
          <input
            value={form.p_title}
            onChange={(e) => setForm({ ...form, p_title: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">Description</label>
          <textarea
            value={form.p_description}
            onChange={(e) =>
              setForm({ ...form, p_description: e.target.value })
            }
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white"
            rows={3}
          />
        </div>

        <div>
          <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">Technologies (comma separated)</label>
          <input
            value={form.p_technologies}
            onChange={(e) =>
              setForm({ ...form, p_technologies: e.target.value })
            }
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">Live Preview URL</label>
          <input
            value={form.p_livePreview}
            onChange={(e) =>
              setForm({ ...form, p_livePreview: e.target.value })
            }
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">Code URL</label>
          <input
            value={form.p_viewCoads}
            onChange={(e) => setForm({ ...form, p_viewCoads: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white"
          />
        </div>

        <div className="md:col-span-2">
          <button
            disabled={loading}
            className="px-4 py-2 rounded-lg bg-black text-white dark:bg-white dark:text-black"
          >
            {loading
              ? "Saving..."
              : isUpdate
              ? "Update Project"
              : "Add Project"}
          </button>
        </div>
      </form>

      {projects.length === 0 ? (
        <p className="text-sm text-gray-700 dark:text-gray-300">
          No projects yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((p) => (
            <div
              key={p._id}
              className="rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden"
            >
              <img
                src={p.p_imgUrl}
                alt={p.p_title}
                className="w-full h-40 object-cover"
              />
              <div className="p-4 space-y-2">
                <div className="font-semibold text-black dark:text-white">
                  {p.p_title}
                </div>
                <div className="text-sm text-gray-700 dark:text-gray-300 line-clamp-3">
                  {p.p_description}
                </div>
                <div className="flex flex-wrap gap-2 text-xs">
                  {(p.p_technologies || []).map((t, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <a
                    href={p.p_livePreview}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-blue-600"
                  >
                    Live
                  </a>
                  <a
                    href={p.p_viewCoads}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-blue-600"
                  >
                    Code
                  </a>
                </div>
                <div className="pt-2 flex gap-2">
                  <button
                    onClick={() => onEdit(p)}
                    className="text-xs px-2 py-1 rounded bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 text-blue-600"
                  >
                    Update
                  </button>
                  <button
                    onClick={() => onDelete(p._id)}
                    className="text-xs px-2 py-1 rounded bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 text-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default ProjectsSection
