import { useState } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";

const Demo = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const location = useLocation();
  const amount = location.state?.amount;

  console.log(amount)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${import.meta.env.VITE_APP_BASE_URL}demo/book`, formData);
      alert(response.data.message || "Demo request sent successfully!");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      alert(error.response?.data?.error || "Error sending request. Try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100  flex flex-col items-center">
      <div className="w-full bg-gradient-to-b from-blue-900 to-blue-600 text-white text-center py-20">
        <h2 className="text-lg mt-10">Demonstration for DentalCare software.</h2>
        <h1 className="text-4xl font-bold mt-10">Book A Demo</h1>
      </div>

      <div className="flex flex-col items-center justify-center min-h-screen p-6">
        <div className="bg-white shadow-lg rounded-2xl p-12 w-full max-w-4xl">
          <h2 className="text-4xl font-bold text-center mb-10">Get in Touch</h2>
          <form className="space-y-8" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-xl font-semibold">Your Name *</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full p-5 border rounded-lg text-xl" required />
              </div>
              <div>
                <label className="block text-xl font-semibold">Your Email *</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full p-5 border rounded-lg text-xl" required />
              </div>
            </div>
            <div>
              <label className="block text-xl font-semibold">Phone Number *</label>
              <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full p-5 border rounded-lg text-xl" required />
            </div>
            <div>
              <label className="block text-xl font-semibold">Comments *</label>
              <textarea name="message" value={formData.message} onChange={handleChange} className="w-full p-5 border rounded-lg text-xl h-40" required></textarea>
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white p-5 rounded-lg text-xl font-bold">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Demo;
