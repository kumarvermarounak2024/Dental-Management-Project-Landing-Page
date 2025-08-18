import { useState } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";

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

const RegistrationPage = () => {
  const location = useLocation();
  const amount = location.state?.amount || 0;
  const plan = location.state?.plan || "";

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    doctorName: "",
    phone: "",
    email: "",
    password: "",
    address:"",
    image: null,
  });

  const [selectedMethod, setSelectedMethod] = useState("TRC-20");
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({ ...formData, [name]: name === "image" ? files[0] : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      payload.append(key, value);
    });
    payload.append("planAmount", amount);
    payload.append("planType", plan);

    console.log(payload)

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_APP_BASE_URL}plan/purchasePlan`,
        payload
      );
      alert(response.data.message || "Registration successful!");
      setFormData({
        firstName: "",
        lastName: "",
        doctorName: "",
        phone: "",
        email: "",
        password: "",
        address:"",
        image: null,
      });
    } catch (error) {
      alert(error.response?.data?.error || "Error submitting form.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#d1fae5] to-white flex justify-center items-center p-6">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-lg border mt-15  border-gray-200">
        <h2 className="text-gray-900 text-3xl font-bold text-center mb-6">Registration</h2>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="flex gap-4">
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
              className="w-full bg-white text-gray-900 border border-gray-300 rounded-md px-3 py-2"
              required
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
              className="w-full bg-white text-gray-900 border border-gray-300 rounded-md px-3 py-2"
              required
            />
          </div>
          <div>
            <input
              type="text"
              name="doctorName"
              placeholder="Doctor Name"
              value={formData.doctorName}
              onChange={handleChange}
              className="w-full bg-white text-gray-900 border border-gray-300 rounded-md px-3 py-2"
              required
            />
          </div>

          <div className="flex gap-4">
            <select
              className="bg-white text-gray-900 border border-gray-300 rounded-md px-3 py-2"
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
              className="w-full bg-white text-gray-900 border border-gray-300 rounded-md px-3 py-2"
              required
            />
          </div>

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full bg-white text-gray-900 border border-gray-300 rounded-md px-3 py-2"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full bg-white text-gray-900 border border-gray-300 rounded-md px-3 py-2"
            required
          />
          <input
            type="address"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            className="w-full bg-white text-gray-900 border border-gray-300 rounded-md px-3 py-2"
            required
          />

          <input
            type="text"
            value={`Plan you Choose :- ${plan}`}
            disabled
            className="w-full bg-gray-100 text-gray-700 border border-gray-300 rounded-md px-3 py-2"
          />
          <input
            type="text"
            value={`Amount:- ${amount}/-`}
            disabled
            className="w-full bg-gray-100 text-gray-700 border border-gray-300 rounded-md px-3 py-2"
          />

          <div>
            <label className="text-gray-700 text-sm font-medium">QR Code Payment</label>
            <div className="h-50 bg-gray-100 rounded-md flex items-center justify-center mt-2 mb-4">
              <img
                src={`/WhatsApp Image 2025-04-16 at 18.11.42_3a0db538.jpg`}
                className="h-50 w-70"
                alt="Payment QR"
              />
            </div>
          </div>

          <div>
            <label className="text-gray-700 text-sm font-medium block mb-1">
              Upload Payment Proof
            </label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleChange}
              className="w-full bg-white text-gray-900 border border-gray-300 rounded-md px-3 py-2"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white rounded-md py-2 mt-6"
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegistrationPage;
