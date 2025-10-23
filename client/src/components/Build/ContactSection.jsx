import React, { useEffect, useState } from 'react'
import axios from 'axios'
import API from '../api'
import Swal from 'sweetalert2'

const ContactSection = () => {
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [exists, setExists] = useState(false)

  const [socials, setSocials] = useState([])
  const [sName, setSName] = useState('')
  const [sIcon, setSIcon] = useState('')
  const [sFile, setSFile] = useState(null)
  const [sLink, setSLink] = useState('')

  const load = async () => {
    try {
      const res = await axios.get(`${API}/api/contact`, { withCredentials: true })
      const data = res.data?.data
      setPhone(data?.phone || '')
      setEmail(data?.email || '')
      setSocials(data?.socialMedias || [])
      setExists(true)
    } catch {
      setPhone('')
      setEmail('')
      setSocials([])
      setExists(false)
    }
  }

  useEffect(() => { load() }, [])

  const onSave = async (e) => {
    e.preventDefault()
    try {
      if (exists) {
        await axios.put(`${API}/api/contact`, { phone, email }, { withCredentials: true })
      } else {
        await axios.post(`${API}/api/contact`, { phone, email, socialMedias: [] }, { withCredentials: true })
      }
      await Swal.fire('Saved', 'Contact info saved', 'success')
      await load()
    } catch (err) {
      await Swal.fire('Error', err.response?.data?.message || 'Failed to save', 'error')
    }
  }

  const addSocial = async (e) => {
    e.preventDefault()
    if (!sName || !sLink || (!sFile && !sIcon)) {
      await Swal.fire('Missing', 'Name, Link and either Icon URL or Icon File are required', 'warning')
      return
    }
    try {
      const fd = new FormData()
      fd.append('name', sName)
      fd.append('your_Link', sLink)
      if (sFile) fd.append('icon', sFile)
      else fd.append('icon', sIcon)

      await axios.post(`${API}/api/contact/social`, fd, { withCredentials: true })
      setSName('')
      setSIcon('')
      setSFile(null)
      setSLink('')
      await load()
    } catch (err) {
      await Swal.fire('Error', err.response?.data?.message || 'Failed to add social', 'error')
    }
  }

  const deleteSocial = async (id) => {
    const ok = await Swal.fire({ title: 'Delete?', text: 'Remove this social link', icon: 'warning', showCancelButton: true })
    if (!ok.isConfirmed) return
    try {
      await axios.delete(`${API}/api/contact/social/${id}`, { withCredentials: true })
      await load()
    } catch (err) {
      await Swal.fire('Error', err.response?.data?.message || 'Failed to delete', 'error')
    }
  }

  return (
    <section className="rounded-2xl bg-white dark:bg-black shadow-sm ring-1 ring-gray-200 dark:ring-gray-800 p-6">
      <h2 className="text-xl font-semibold text-black dark:text-white mb-4">Contact</h2>

      <form onSubmit={onSave} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">Phone</label>
          <input value={phone} onChange={(e)=>setPhone(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white" />
        </div>
        <div>
          <label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">Email</label>
          <input value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white" />
        </div>
        <div className="md:col-span-2">
          <button className="px-4 py-2 rounded-lg bg-black text-white dark:bg-white dark:text-black">Save Contact</button>
        </div>
      </form>

      <div className="border-t border-gray-200 dark:border-gray-800 pt-4">
        <h3 className="font-semibold text-black dark:text-white mb-3">Social Links</h3>
        <form onSubmit={addSocial} className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-4">
          <input value={sName} onChange={(e)=>setSName(e.target.value)} placeholder="Name" className="px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white" />
          <input value={sIcon} onChange={(e)=>setSIcon(e.target.value)} placeholder="Icon URL or class" className="px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white" />
          <input type="file" accept="image/*" onChange={(e)=>setSFile(e.target.files?.[0] || null)} className="block w-full text-sm text-gray-700 dark:text-gray-300 
                       file:mr-3 file:py-2 file:px-4 
                       file:rounded-lg file:border-0 
                       file:text-sm file:font-semibold 
                       file:bg-gray-600 file:text-white 
                       hover:file:bg-gray-800 
                       dark:file:bg-gray-200 dark:file:text-black dark:hover:file:bg-gray-300" />
          <input value={sLink} onChange={(e)=>setSLink(e.target.value)} placeholder="Link" className="px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white" />
          <button className="px-4 py-2 rounded-lg bg-black text-white dark:bg-white dark:text-black">Add</button>
        </form>

        {socials.length === 0 ? (
          <p className="text-sm text-gray-700 dark:text-gray-300">No social links added.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {socials.map((s) => (
              <div key={s._id} className="rounded-xl border border-gray-200 dark:border-gray-800 p-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {s.icon && s.icon.startsWith('http') ? (
                    <img src={s.icon} alt={s.name} className="w-6 h-6 rounded-full object-cover" />
                  ) : null}
                  <div>
                    <div className="text-sm text-black dark:text-white">{s.name}</div>
                    <a href={s.your_Link} className="text-xs text-blue-600" target="_blank" rel="noreferrer">{s.your_Link}</a>
                  </div>
                </div>
                <button onClick={()=>deleteSocial(s._id)} className="text-xs px-2 py-1 rounded bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 text-red-600">Delete</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default ContactSection
