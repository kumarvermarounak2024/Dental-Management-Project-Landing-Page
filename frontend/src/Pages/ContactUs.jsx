import React, { useEffect,useState } from "react";
import axios from 'axios';

const ContactPage = () => {
//   useEffect(() => {
//        window.scrollTo(0, 0);
//   }, []);

    const [formData, setFormData] = useState({
      name: "",
      address: "",
      phoneNumber: "",
      email: "",
      message: "",
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
      const { name, value } = e.target;
      setFormData({ ...formData, [name]: value });
    };
  
 const handleSubmit = async (e) => {
   e.preventDefault();
   console.log(formData);
   try {
     const response = await axios.post(
       `${import.meta.env.VITE_APP_BASE_URL}contacts/create`,
       formData
     );
     setSuccess("Message sent successfully");
     setError("");
     console.log(response.data, "contact response data");
     setFormData({
       name: "",
       address: "",
       phoneNumber: "",
       email: "",
       message: "",
     });
   } catch (error) {
     setError(error.response?.data?.message || "Failed to send message");
     setSuccess("");
   }
 };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#d1fae5] z-0"></div>

      {/* Top Section with Skewed Element */}
      <div className="relative z-20 container mx-auto py-16 md:py-24">
        {/* Main Content */}
        <div className="max-w-4xl mx-auto pl-12 mt-3 ">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold  text-[#2969ac] mb-3">
            Contact
          </h1>
          <p className="text-lg md:text-xl text-gray-700 mb-12">
            Looking for more information or want to get a  demo of
            DentalCare?
          </p>
        </div>
      </div>

      {/* Skewed Element */}
      <div className="relative h-32 md:h-48 lg:h-40 bg-white transform -skew-y-3 z-10 -mb-10"></div>

      {/* Content Below Skew Effect */}
      <div className="relative z-20 bg-white">
        <div className="container mx-auto px-4 ">
          <div className="flex flex-col justify-center lg:flex-row gap-8">
            {/* Form Section - Takes more width on larger screens */}
            <div className="w-full lg:w-2/3">
              <form className="space-y-4 rounded-xl mb-10" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Name"
                    name="name"
                    className="border border-gray-300 p-2 rounded w-full"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                  <input
                    type="text"
                    placeholder="Address"
                    name="address"
                    className="border border-gray-300 p-2 rounded w-full"
                    value={formData.address}
                    onChange={handleChange}
                    required
                  />
                  <input
                    type="number"
                    placeholder="Phone Number"
                    name="phoneNumber"
                    className="border border-gray-300 p-2 rounded w-full"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    name="email"
                    className="border border-gray-300 p-2 rounded w-full"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <textarea
                  placeholder="Message"
                  name="message"
                  className="border border-gray-300 p-2 rounded w-full h-32"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
                <div className="flex items-center ">
                  <input type="checkbox" className="mr-2 cursor-pointer" required />
                  <span>
                    By sending this form I confirm that I have read and accept
                    the
                    <a href="#" className="text-blue-500">
                      {" "}
                      Privacy Policy
                    </a>
                  </span>
                </div>
                <div className="text-center ">
                <button
                  type="submit"
                  className="w-fit mx-auto px-5 cursor-pointer text-lg  bg-blue-500 text-white py-1.5 rounded mt-4 hover:bg-blue-600"
                >
                  Submit
                </button>
                </div>
             
              </form>
              {error && (
                <div className="mt-4 text-center text-red-500">{error}</div>
              )}
              {success && (
                <div className="mt-4 text-center text-green-500">{success}</div>
              )}
            </div>

          
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
