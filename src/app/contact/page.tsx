"use client"; 

import React, { useState, ChangeEvent, FormEvent } from 'react';

interface FormData {
  fullName: string;
  email: string;
  contactNo: string;
  city: string;
  category: string;
  subject: string;
  message: string;
}

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    contactNo: '',
    city: '',
    category: 'Motorcycle Inquiry',
    subject: '',
    message: '',
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    // Yahan aap apni API call kar sakte hain
  };

  // Styling constants
  const inputStyle = "w-full p-2 border border-red-500 rounded-md outline-none focus:ring-1 focus:ring-red-600 text-gray-700 placeholder-gray-400";
  const labelStyle = "block text-red-600 text-sm mb-1";

  return (
    <div className="bg-gray-50 min-h-screen p-8 flex justify-center">
      <div className="w-full max-w-4xl bg-transparent">
        <h2 className="text-red-600 text-2xl font-bold mb-6">Contact Us Form</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Row 1: Full Name & Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelStyle}>Full Name*</label>
              <input
                type="text"
                name="fullName"
                className={inputStyle}
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className={labelStyle}>Email*</label>
              <input
                type="email"
                name="email"
                className={inputStyle}
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Row 2: Contact No & City */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelStyle}>Contact No.*</label>
              <input
                type="text"
                name="contactNo"
                className={inputStyle}
                value={formData.contactNo}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className={labelStyle}>City*</label>
              <input
                type="text"
                name="city"
                className={inputStyle}
                value={formData.city}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Category Dropdown */}
          <div>
            <label className={labelStyle}>Category*:</label>
            <select
              name="category"
              className={inputStyle}
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="Motorcycle Inquiry">Motorcycle Inquiry</option>
              <option value="General Support">General Support</option>
              <option value="Feedback">Feedback</option>
            </select>
          </div>

          {/* Subject */}
          <div>
            <label className={labelStyle}>Subject*</label>
            <input
              type="text"
              name="subject"
              className={inputStyle}
              value={formData.subject}
              onChange={handleChange}
              required
            />
          </div>

          {/* Message Textarea */}
          <div>
            <label className={labelStyle}>Message</label>
            <textarea
              name="message"
              rows={8}
              className={inputStyle}
              value={formData.message}
              onChange={handleChange}
            ></textarea>
          </div>

          {/* Footer: Required note and Submit button */}
          <div className="flex justify-between items-center pt-2">
            <span className="text-red-600 text-sm">* fields are required</span>
            <button
              type="submit"
              className="px-8 py-2 border border-red-600 text-red-600 font-medium rounded hover:bg-red-600 hover:text-white transition-colors"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
