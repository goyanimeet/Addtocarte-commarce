import React, { useState } from "react";

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thanks ${form.name}! We'll get back to you soon.`);
    setForm({ name:"", email: "", message: "" });
  };

  return (
    <div>
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8 flex flex-col lg:flex-row gap-12">
          {/* Left Side: Contact Form */}
          <div className="w-full lg:w-1/2 bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
            <p className="text-gray-600 mb-6">
              Have a question, feedback, or collaboration in mind? Send us a
              message and we’ll respond promptly.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-1" htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:border-blue-500 focus:ring focus:ring-blue-200 outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-1" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:border-blue-500 focus:ring focus:ring-blue-200 outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-1" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={form.message}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:border-blue-500 focus:ring focus:ring-blue-200 outline-none"
                />
              </div>
              <button
                type="submit"
                className="mt-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-md transition"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Right Side: Location & Info */}
          <div className="w-full flex justify-between flex-col lg:w-1/2 space-y-6">
            <h2 className="text-3xl font-bold mb-4">Visit Our Store</h2>
            {/* Google Map Embed */}
            <div className="w-full h-98 rounded-lg overflow-hidden shadow-md">
              <iframe
                title="company-location"
                src="https://maps.google.com/maps?q=Ahmedabad, Gujarat, India&output=embed"
                width="100%"
                height="100%"
                className="border-0"
                allowFullScreen
                loading="lazy"
              />
            </div>
            {/* Contact Details */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-2">Our Store</h3>
              <p className="text-gray-700 mb-1">
                123 Main Street, Ahmedabad, Gujarat, India
              </p>
              <p className="text-gray-700 mb-1">Phone: +91-123-456-7890</p>
              <p className="text-gray-700">Email: support@mye-store.com</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
