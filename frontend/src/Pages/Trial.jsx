import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";

const countryCodes = [
  { code: "+91", label: "🇮🇳 " },
  { code: "+1", label: "🇺🇸" },
  { code: "+44", label: "🇬🇧" },
];

const countryOptions = countryCodes.map((c) => (
  <option key={c.code} value={c.code}>
    {c.label} ({c.code})
  </option>
));

const Trial = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    doctorName: "",
    phone: "",
    email: "",
    password: "",
    address: "",
    country: "",
    planType: "Trail Plan",
    planAmount: "0",
    // termsAccepted: false,
    // consentGiven: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // if (!formData.termsAccepted || !formData.consentGiven) {
    //   alert("Please accept terms and consent to proceed.");
    //   return;
    // }

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_APP_BASE_URL}plan/purchasePlan`,
        formData
      );
      alert("Trial session request submitted successfully!");
      console.log(response.data);
    } catch (error) {
      alert("Error submitting trial request");
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#d1fae5] to-white flex justify-center items-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full p-6 bg-white shadow-xl mt-15 rounded-2xl border border-gray-200"
      >
        <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">
          🦷 Book a 15-Day Dental Trial Session
        </h2>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="flex gap-4">
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
              required
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
              required
            />
          </div>

          <input
            type="text"
            name="doctorName"
            placeholder="Doctor Name"
            value={formData.doctorName}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
            required
          />

          <div className="flex gap-4">
            <select
              name="country"
              value={formData.country}
              onChange={handleChange}
              className="w-1/3 border border-gray-300 rounded-md px-3 py-2"
              required
            >
              {countryOptions}
            </select>
            <input
              type="tel"
              name="phone"
              placeholder="Phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-2/3 border border-gray-300 rounded-md px-3 py-2"
              required
            />
          </div>

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
            required
          />

          <input
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
            required
          />

          <input
            type="text"
            value={`Plan: ${formData.planType}`}
            disabled
            className="w-full bg-gray-100 text-gray-700 border border-gray-300 rounded-md px-3 py-2"
          />

          <input
            type="text"
            value={`Amount: ${formData.planAmount}`}
            disabled
            className="w-full bg-gray-100 text-gray-700 border border-gray-300 rounded-md px-3 py-2"
          />

          {/* <div className="flex items-center gap-2">
            <input
              type="checkbox"
              name="termsAccepted"
              checked={formData.termsAccepted}
              onChange={handleChange}
              className="w-4 h-4"
            />
            <label>I accept the terms & conditions</label>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              name="consentGiven"
              checked={formData.consentGiven}
              onChange={handleChange}
              className="w-4 h-4"
            />
            <label>I consent to the use of my information</label>
          </div> */}

          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white rounded-md py-2 mt-4"
          >
            Sign Up
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default Trial;
