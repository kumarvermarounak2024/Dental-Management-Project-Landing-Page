// import React from "react";
// import { Link } from "react-router-dom";
// import One from "../assets/one.jpg";
// import Two from "../assets/Two.jpg";
// import Dental from "../assets/dental.png"

// const Home = () => {
//   return (
//     <>
//       <div className="bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 min-h-screen flex flex-col justify-center items-center text-white text-center px-4">
//         <section className="w-full max-w-7xl mx-auto mt-[68px] pb-16 px-4">
//           <div className="text-center">
//             <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight drop-shadow-lg mt-15">
//               Best Dental Practice Management Software for Dental Clinics &
//               Hospitals
//             </h1>

//             {/* Images */}
//             <div className="flex flex-col md:flex-row justify-center items-center mt-12 gap-10">
//               {/* Left Side - Image */}
//               <div className="w-full md:w-1/2 flex justify-center">
//                 <img
//                   src={Two}
//                   alt="Doctor Left"
//                   className="w-full max-w-md md:max-w-xl rounded-3xl shadow-2xl border-4 border-white hover:scale-105 transition-transform duration-500 ease-in-out"
//                 />
//               </div>
//               {/* Right Side - Image */}
//               <div className="w-full md:w-1/2 flex justify-center mt-8 md:mt-0">
//                 <img
//                   src={One}
//                   alt="Doctor Right"
//                   className="w-full max-w-md md:max-w-xl rounded-3xl shadow-2xl border-4 border-white hover:scale-105 transition-transform duration-500 ease-in-out"
//                 />
//               </div>
//             </div>

//             {/* Text and Buttons */}
//             <div className="flex flex-col md:flex-row justify-center items-stretch gap-12 mt-20">
//               {/* DentalCare Pro */}
//               <div className="bg-white text-green-600 p-10 rounded-3xl shadow-2xl flex flex-col justify-between max-w-md w-full hover:shadow-green-300 transition-shadow duration-500">
//                 <div>
//                   <h2 className="text-2xl font-bold mb-4">DentalCare Pro</h2>
//                   <p className="text-base leading-relaxed text-start">
//                     " Designed for clinics with multiple branches and a
//                     dedicated team, our Pro Plan ensures smooth operations,
//                     efficient staff management, and enhanced patient care.
//                     Perfect for practices with accountants, lab managers,
//                     admins, and multiple dentists. "
//                   </p>
//                 </div>
//                 <Link
//                   to="/About Us"
//                   className="mt-6 inline-block px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-full shadow-md transition duration-300 ease-in-out"
//                 >
//                   Explore More →
//                 </Link>
//               </div>

//               {/* DentalCare Lite */}
//               <div className="bg-white text-green-600 p-10 rounded-3xl shadow-2xl flex flex-col justify-between max-w-md w-full hover:shadow-green-300 transition-shadow duration-500">
//                 <div>
//                   <h2 className="text-2xl font-bold mb-4">DentalCare Lite</h2>
//                   <p className="text-base leading-relaxed text-start">
//                     " Ideal for solo dentists or clinics managed by a dentist
//                     and a receptionist. The Lite Plan keeps things simple,
//                     helping you focus on patient care while managing
//                     appointments and essential tasks with ease. "
//                   </p>
//                 </div>
//                 <Link
//                   to="/About Us"
//                   className="mt-6 inline-block px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-full shadow-md transition duration-300 ease-in-out"
//                 >
//                   Explore More →
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </section>
//       </div>
//     </>
//   );
// };

// export default Home;

import React from "react";
import { Link } from "react-router-dom";
import Teeth1 from "../assets/teeth1.png";
import Teeth from "../assets/teeth.png";
import Dental from "../assets/dental.png";

const Home = () => {
  return (
    <>
      <div className="bg-[#d1fae5] min-h-screen flex flex-col justify-center items-center text-green-900 text-center px-4">
        <section className="w-full max-w-7xl mx-auto mt-[68px] pb-16 px-4">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight drop-shadow-lg mt-15">
              Best Dental Practice Management Software for Dental Clinics &
              Hospitals
            </h1>

            {/* Dental Image and Description Side by Side */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-10 mt-12">
              {/* Dental Image */}
              <div className="hover:scale-105 transition-transform duration-500 ease-in-out shadow-xl rounded-3xl">
                <img
                  src={Dental}
                  alt="Dental Picture"
                  className="w-full max-w-[580px]  md:max-w-[500px] h-[400px] rounded-3xl"
                />
              </div>

              {/* Talking Content */}
              <div className="text-left max-w-xl">
                <h2 className="text-2xl font-bold mb-4">
                  Your Smart Dental Companion 🦷
                </h2>
                <p className="text-lg text-green-800 leading-relaxed">
                  Hey there! 👋 I'm not just a pretty image — I'm your
                  all-in-one assistant for managing your dental clinic. From
                  patient scheduling to record management, I help keep your
                  clinic running smoothly. Let's simplify your day — one healthy
                  smile at a time!
                </p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row justify-center items-center mt-12 gap-10">
              {/* Left Image with Flip Hover */}
              <div className="w-full md:w-1/3 flex justify-center">
                <div className="relative w-full md:w-[400px] h-[350px] perspective">
                  <div className="w-full h-full transition-transform duration-700 transform-style preserve-3d hover:rotate-y-180">
                    <img
                      src={Teeth1}
                      alt="Dental Image Left"
                      className="absolute w-full h-full object-cover rounded-3xl backface-hidden"
                    />
                    <img
                      src={Teeth1}
                      alt="Dental Image Left Back"
                      className="absolute w-full h-full object-cover rounded-3xl backface-hidden transform rotate-y-180"
                    />
                  </div>
                </div>
              </div>

              {/* Center Text Content */}
              <div className="w-full md:w-1/3 flex flex-col justify-center items-center text-center px-4">
                <h2 className="text-2xl md:text-3xl font-bold text-start text-green-700 mb-4">
                  🦷 Advanced Dental Caring
                </h2>
                <p className="text-green-900 text-start md:text-lg leading-relaxed g-1 p-1 m-2">
                  Experience next-level dental care with precision tools and
                  gentle hands. <br />
                  🛠️ Powered by cutting-edge technology for faster, safer
                  treatments. <br />
                  😊 We put your comfort and smile at the heart of everything we
                  do. <br />
                  🌿 Modern, clean, and compassionate — because your smile
                  matters.
                </p>
              </div>

              {/* Right Image with Flip Hover */}
              <div className="w-full md:w-1/3 flex justify-center mt-8 md:mt-0">
                <div className="relative w-full md:w-[400px] h-[350px] perspective">
                  <div className="w-full h-full transition-transform duration-700 transform-style preserve-3d hover:rotate-y-180">
                    <img
                      src={Teeth}
                      alt="Dental Image Right"
                      className="absolute w-full h-full object-cover rounded-3xl backface-hidden"
                    />
                    <img
                      src={Teeth}
                      alt="Dental Image Right Back"
                      className="absolute w-full h-full object-cover rounded-3xl backface-hidden transform rotate-y-180"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Text Boxes */}

            <div className="flex flex-col md:flex-row justify-center items-stretch gap-12 mt-20 bg-green-50 p-8 rounded-3xl shadow-inner">
              {/* DentalCare Pro */}
              <div className="bg-white text-green-800 p-8 rounded-3xl shadow-lg flex flex-col justify-between max-w-md w-full hover:shadow-green-600 transition-shadow duration-500">
                <div>
                  <h2 className="text-2xl font-semibold mb-4">
                    DentalCare Pro
                  </h2>
                  <p className="text-base leading-relaxed text-start">
                    Designed for clinics with multiple branches and a dedicated
                    team, our Pro Plan ensures smooth operations, efficient
                    staff management, and enhanced patient care. Perfect for
                    practices with accountants, lab managers, admins, and
                    multiple dentists.
                  </p>
                </div>
                <Link
                  to="/About Us"
                  className="mt-6 inline-block px-6 py-3 bg-green-700 hover:bg-green-800 text-white font-medium rounded-full shadow-md transition duration-300 ease-in-out"
                >
                  Explore More →
                </Link>
              </div>

              {/* DentalCare Lite */}
              <div className="bg-white text-green-800 p-8 rounded-3xl shadow-lg flex flex-col justify-between max-w-md w-full hover:shadow-green-600 transition-shadow duration-500">
                <div>
                  <h2 className="text-2xl font-semibold mb-4">
                    DentalCare Lite
                  </h2>
                  <p className="text-base leading-relaxed text-start">
                    Ideal for solo dentists or clinics managed by a dentist and
                    a receptionist. The Lite Plan keeps things simple, helping
                    you focus on patient care while managing appointments and
                    essential tasks with ease.
                  </p>
                </div>
                <Link
                  to="/About Us"
                  className="mt-6 inline-block px-6 py-3 bg-green-700 hover:bg-green-900 text-white font-medium rounded-full shadow-md transition duration-300 ease-in-out"
                >
                  Explore More →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;
