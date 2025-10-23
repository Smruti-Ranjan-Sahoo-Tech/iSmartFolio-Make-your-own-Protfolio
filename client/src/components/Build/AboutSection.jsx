import React, { useEffect, useState } from 'react'
import axios from 'axios'
import API from '../api'
import Swal from 'sweetalert2'

const emptyExp = {
  role: '',
  location: '',
  companyName: '',
  job_type: 'Full-time',
  job_start: '',
  job_end: ''
}

const emptyEdu = {
  cource_type: '',
  location: '',
  cource_roll: 'Full-time',
  cource_start: '',
  cource_end: '',
  cource_name: '',
  percentage: ''
}

const AboutSection = () => {
  const [about, setAbout] = useState('')
  const [exists, setExists] = useState(false)
  const [loading, setLoading] = useState(false)

  const [work, setWork] = useState([])
  const [education, setEducation] = useState([])

  const [newExp, setNewExp] = useState(emptyExp)
  const [newEdu, setNewEdu] = useState(emptyEdu)

  const load = async () => {
    try {
      const res = await axios.get(`${API}/api/about`, { withCredentials: true })
      const data = res.data?.data
      setAbout(data?.about_me || '')
      setWork(data?.w_experience || [])
      setEducation(data?.education || [])
      setExists(true)
    } catch {
      setAbout('')
      setWork([])
      setEducation([])
      setExists(false)
    }
  }

  useEffect(() => { load() }, [])

  const onSaveAbout = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      if (exists) {
        await axios.put(`${API}/api/about`, { about_me: about }, { withCredentials: true })
      } else {
        await axios.post(`${API}/api/about`, { about_me: about }, { withCredentials: true })
      }
      await Swal.fire('Saved', 'About information saved', 'success')
      await load()
    } catch (err) {
      await Swal.fire('Error', err.response?.data?.message || 'Failed to save', 'error')
    } finally {
      setLoading(false)
    }
  }

  const addExperience = async (e) => {
    e.preventDefault()
    const required = [newExp.role, newExp.location, newExp.companyName, newExp.job_type, newExp.job_start]
    if (required.some(v => !v)) {
      await Swal.fire('Missing', 'Please fill required work fields', 'warning')
      return
    }
    try {
      await axios.post(`${API}/api/about/work`, {
        ...newExp,
        job_start: newExp.job_start ? new Date(newExp.job_start) : undefined,
        job_end: newExp.job_end ? new Date(newExp.job_end) : undefined
      }, { withCredentials: true })
      setNewExp(emptyExp)
      await load()
    } catch (err) {
      await Swal.fire('Error', err.response?.data?.message || 'Failed to add work experience', 'error')
    }
  }

  const deleteExperience = async (id) => {
    const ok = await Swal.fire({ title: 'Delete?', text: 'Remove this work entry', icon: 'warning', showCancelButton: true })
    if (!ok.isConfirmed) return
    try {
      await axios.delete(`${API}/api/about/work/${id}`, { withCredentials: true })
      await load()
    } catch (err) {
      await Swal.fire('Error', err.response?.data?.message || 'Failed to delete', 'error')
    }
  }

  const addEducation = async (e) => {
    e.preventDefault()
    const required = [newEdu.cource_type, newEdu.location, newEdu.cource_roll, newEdu.cource_start, newEdu.cource_name]
    if (required.some(v => !v)) {
      await Swal.fire('Missing', 'Please fill required education fields', 'warning')
      return
    }
    try {
      await axios.post(`${API}/api/about/education`, {
        ...newEdu,
        cource_start: newEdu.cource_start ? new Date(newEdu.cource_start) : undefined,
        cource_end: newEdu.cource_end ? new Date(newEdu.cource_end) : undefined,
        percentage: newEdu.percentage !== '' ? Number(newEdu.percentage) : undefined
      }, { withCredentials: true })
      setNewEdu(emptyEdu)
      await load()
    } catch (err) {
      await Swal.fire('Error', err.response?.data?.message || 'Failed to add education', 'error')
    }
  }

  const deleteEducation = async (id) => {
    const ok = await Swal.fire({ title: 'Delete?', text: 'Remove this education entry', icon: 'warning', showCancelButton: true })
    if (!ok.isConfirmed) return
    try {
      await axios.delete(`${API}/api/about/education/${id}`, { withCredentials: true })
      await load()
    } catch (err) {
      await Swal.fire('Error', err.response?.data?.message || 'Failed to delete', 'error')
    }
  }

  return (
    <section className="rounded-2xl bg-white dark:bg-black shadow-sm ring-1 ring-gray-200 dark:ring-gray-800 p-6">
      <h2 className="text-xl font-semibold text-black dark:text-white mb-4">About Me</h2>

      <form onSubmit={onSaveAbout} className="space-y-3 mb-8">
        <textarea value={about} onChange={(e)=>setAbout(e.target.value)} rows={4} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white" />
        <button disabled={loading} className="px-4 py-2 rounded-lg bg-black text-white dark:bg-white dark:text-black disabled:opacity-60">{loading ? 'Saving...' : 'Save About'}</button>
      </form>

      <div className="mb-8">
        <h3 className="text-lg font-semibold text-black dark:text-white mb-3">Work Experience</h3>
        <form onSubmit={addExperience} className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
          <input value={newExp.role} onChange={(e)=>setNewExp({...newExp, role: e.target.value})} placeholder="Role" className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white" />
          <input value={newExp.companyName} onChange={(e)=>setNewExp({...newExp, companyName: e.target.value})} placeholder="Company" className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white" />
          <input value={newExp.location} onChange={(e)=>setNewExp({...newExp, location: e.target.value})} placeholder="Location" className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white" />
          <select value={newExp.job_type} onChange={(e)=>setNewExp({...newExp, job_type: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white">
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Internship</option>
            <option>Contract</option>
          </select>
          <input type="date" value={newExp.job_start} onChange={(e)=>setNewExp({...newExp, job_start: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white" />
          <input type="date" value={newExp.job_end} onChange={(e)=>setNewExp({...newExp, job_end: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white" />
          <div className="md:col-span-3">
            <button className="px-4 py-2 rounded-lg bg-black text-white dark:bg-white dark:text-black">Add Experience</button>
          </div>
        </form>
        {work.length === 0 ? (
          <p className="text-sm text-gray-700 dark:text-gray-300">No work experience yet.</p>
        ) : (
          <ul className="space-y-2">
            {work.map(w => (
              <li key={w._id} className="flex items-center justify-between rounded-lg border border-gray-200 dark:border-gray-800 px-3 py-2">
                <div className="text-sm text-black dark:text-white">
                  <span className="font-medium">{w.role}</span> at {w.companyName} • {w.location} • {w.job_type}
                </div>
                <button onClick={()=>deleteExperience(w._id)} className="text-xs px-2 py-1 rounded bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 text-red-600">Delete</button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <h3 className="text-lg font-semibold text-black dark:text-white mb-3">Education</h3>
        <form onSubmit={addEducation} className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
          <input value={newEdu.cource_name} onChange={(e)=>setNewEdu({...newEdu, cource_name: e.target.value})} placeholder="Course Name" className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white" />
          <input value={newEdu.cource_type} onChange={(e)=>setNewEdu({...newEdu, cource_type: e.target.value})} placeholder="Course Type" className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white" />
          <input value={newEdu.location} onChange={(e)=>setNewEdu({...newEdu, location: e.target.value})} placeholder="Location" className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white" />
          <select value={newEdu.cource_roll} onChange={(e)=>setNewEdu({...newEdu, cource_roll: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white">
            <option>Full-time</option>
            <option>Part-time</option>
          </select>
          <input type="date" value={newEdu.cource_start} onChange={(e)=>setNewEdu({...newEdu, cource_start: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white" />
          <input type="date" value={newEdu.cource_end} onChange={(e)=>setNewEdu({...newEdu, cource_end: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white" />
          <input type="number" step="0.01" value={newEdu.percentage} onChange={(e)=>setNewEdu({...newEdu, percentage: e.target.value})} placeholder="Percentage" className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white" />
          <div className="md:col-span-3">
            <button className="px-4 py-2 rounded-lg bg-black text-white dark:bg-white dark:text-black">Add Education</button>
          </div>
        </form>
        {education.length === 0 ? (
          <p className="text-sm text-gray-700 dark:text-gray-300">No education added yet.</p>
        ) : (
          <ul className="space-y-2">
            {education.map(ed => (
              <li key={ed._id} className="flex items-center justify-between rounded-lg border border-gray-200 dark:border-gray-800 px-3 py-2">
                <div className="text-sm text-black dark:text-white">
                  <span className="font-medium">{ed.cource_name}</span> • {ed.cource_type} • {ed.location} • {ed.cource_roll}
                </div>
                <button onClick={()=>deleteEducation(ed._id)} className="text-xs px-2 py-1 rounded bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 text-red-600">Delete</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

export default AboutSection
