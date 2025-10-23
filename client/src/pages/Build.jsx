import React, { useEffect, useState } from 'react'
import axios from 'axios'
import API from '../components/api'
import HeroSection from '../components/Build/HeroSection.jsx'
import TechStackSection from '../components/Build/TechStackSection.jsx'
import ProjectsSection from '../components/Build/ProjectsSection.jsx'
import AboutSection from '../components/Build/AboutSection.jsx'
import ContactSection from '../components/Build/ContactSection.jsx'
import redirectLink from '../components/resumeShow.js'
import Swal from 'sweetalert2'
import Theme from '../components/Build/Theme.jsx'

const CopyPortfolioLink = () => {
  const [id, setId] = useState('')

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await axios.get(`${API}/api/hero/show`, { withCredentials: true })
        const h = (res.data?.data || [])[0]
        if (h?.nanoid) setId(h.nanoid)
      } catch (err) {
        console.error(err)
      }
    }
    fetch()
  }, [])

  const handleCopy = () => {
    if (!id) return
    const link = `${redirectLink}/${id}`
    navigator.clipboard.writeText(link).then(() => {
      Swal.fire({
        title: '✅ Link Copied!',
        text: 'Your portfolio link has been copied to clipboard.',
        icon: 'success',
        showConfirmButton: false,
        timer: 2000,
        timerProgressBar: true,
        position: 'top-end',
        toast: true,
        background: '#1f2937', // dark bg
        color: '#fff',
      })
    })
  }

  if (!id) return null
  return (
    <button
      onClick={handleCopy}
      className="px-3 py-1 rounded bg-white text-black dark:bg-black dark:text-white border border-black dark:border-white hover:bg-gray-100 dark:hover:bg-gray-800"
    >
      Copy Portfolio Link
    </button>
  )
}

const Build = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-extrabold text-black dark:text-white">Build Your Portfolio</h1>
          <CopyPortfolioLink />
        </div>
        <div className="space-y-10">
          <Theme/>
          <HeroSection />
          <TechStackSection />
          <ProjectsSection />
          <AboutSection />
          <ContactSection />
        </div>
      </div>
    </div>
  )
}

export default Build
