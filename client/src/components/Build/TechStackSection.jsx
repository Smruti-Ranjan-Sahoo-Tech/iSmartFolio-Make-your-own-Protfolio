import React, { useEffect, useState } from 'react'
import axios from 'axios'
import API from '../api'
import Swal from 'sweetalert2'

const TechStackSection = () => {
  const [list, setList] = useState([])
  const [stackName, setStackName] = useState('')
  const [file, setFile] = useState(null)
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)

  const load = async () => {
    try {
      const res = await axios.get(`${API}/api/tech/show`, { withCredentials: true })
      setList(res.data?.data?.tStack || [])
    } catch {
      setList([])
    }
  }

  useEffect(() => { load() }, [])

  const onAdd = async (e) => {
    e.preventDefault()
    if (!stackName || (!file && !url)) {
      await Swal.fire('Missing', 'Stack name and either Icon URL or File is required', 'warning')
      return
    }
    setLoading(true)
    try {
      const fd = new FormData()
      fd.append('stackName', stackName)
      if (file) fd.append('imgUrl', file)
      else fd.append('imgUrl', url)

      await axios.post(`${API}/api/tech/add`, fd, { withCredentials: true })
      setStackName('')
      setFile(null)
      setUrl('')
      await load()
      await Swal.fire('Added', 'Tech stack added', 'success')
    } catch (err) {
      await Swal.fire('Error', err.response?.data?.message || 'Failed to add tech', 'error')
    } finally {
      setLoading(false)
    }
  }

  const onDelete = async (id) => {
    const ok = await Swal.fire({
      title: 'Delete?',
      text: 'Remove this stack item',
      icon: 'warning',
      showCancelButton: true
    })
    if (!ok.isConfirmed) return
    try {
      await axios.delete(`${API}/api/tech/delete/${id}`, { withCredentials: true })
      await load()
    } catch (err) {
      await Swal.fire('Error', err.response?.data?.message || 'Failed to delete', 'error')
    }
  }

  return (
    <section className="rounded-2xl bg-white dark:bg-black shadow-sm ring-1 ring-gray-200 dark:ring-gray-800 p-6">
      <h2 className="text-xl font-semibold text-black dark:text-white mb-4">Tech Stack</h2>
      
      <form onSubmit={onAdd} className="flex flex-col md:flex-row gap-3 items-start md:items-end mb-6">
        
        <div className="flex-1 w-full">
          <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">Name</label>
          <input 
            value={stackName} 
            onChange={(e)=>setStackName(e.target.value)} 
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white" 
          />
        </div>

        <div className="flex-1 w-full">
          <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">Icon URL</label>
          <input 
            value={url} 
            onChange={(e)=>setUrl(e.target.value)} 
            placeholder="https://example.com/icon.png"
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white" 
          />
        </div>

        <div>
          <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">Upload Icon</label>
          <input 
            type="file" 
            accept="image/*" 
            onChange={(e)=>setFile(e.target.files?.[0] || null)} 
            className="block w-full text-sm text-gray-700 dark:text-gray-300 
                       file:mr-3 file:py-2 file:px-4 
                       file:rounded-lg file:border-0 
                       file:text-sm file:font-semibold 
                       file:bg-gray-600 file:text-white 
                       hover:file:bg-gray-800 
                       dark:file:bg-gray-200 dark:file:text-black dark:hover:file:bg-gray-300"
          />
        </div>

        <button 
          disabled={loading} 
          className="px-4 py-2 rounded-lg bg-black text-white dark:bg-white dark:text-black disabled:opacity-60"
        >
          {loading ? 'Adding...' : '+'}
        </button>
      </form>

      {list.length === 0 ? (
        <p className="text-sm text-gray-700 dark:text-gray-300">No tech added yet.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {list.map((s) => (
            <div key={s._id} className="rounded-xl border border-gray-200 dark:border-gray-800 p-3 flex flex-col items-center gap-2">
              <img src={s.imgUrl} alt={s.stackName} className="w-14 h-14 rounded-full object-cover" />
              <div className="text-sm text-black dark:text-white text-center">{s.stackName}</div>
              <button 
                onClick={()=>onDelete(s._id)} 
                className="text-xs px-2 py-1 rounded bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 text-red-600"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default TechStackSection
