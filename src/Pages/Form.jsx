import React, { useState } from 'react'
import { toast, Toaster } from 'react-hot-toast'

export default function Form() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    toast.success(`${name}Thank you for your interest. We will contact you shortly!`)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <div className="min-h-screen bg-white py-10 px-5 flex items-center justify-center">
      <Toaster position="top-right" />
      <div className="max-w-md w-full bg-blue-50 p-10 rounded-lg border border-gray-200">
        <h1 className="text-3xl font-semibold text-gray-900 mb-8 text-center">
          Contact Me
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="mb-5">
            <label className="block mb-2 font-medium text-gray-700">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-3 py-3 border border-gray-300 rounded-md text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="mb-5">
            <label className="block mb-2 font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-3 py-3 border border-gray-300 rounded-md text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="mb-8">
            <label className="block mb-2 font-medium text-gray-700">
              Message
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="5"
              className="w-full px-3 py-3 border border-gray-300 rounded-md text-base resize-vertical focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-3 rounded-md text-base font-semibold hover:bg-blue-600 transition-colors duration-200"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  )
}
