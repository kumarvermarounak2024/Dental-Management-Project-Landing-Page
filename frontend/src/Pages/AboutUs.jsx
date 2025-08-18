import React from "react";
import mission from "../assets/svg/mission.svg";
import vision from "../assets/svg/vision.svg";
import About from "../assets/about.png";

const features = [
  { icon: "👨‍⚕️", title: "Standardizing cost, quality and hygiene" },
  { icon: "🏥", title: "Bringing dentistry into mainstream medicine" },
  { icon: "🌇️", title: "Creating awareness around good oral hygiene" },
  { icon: "💻", title: "Digitizing the dental healthcare industry" },
];

const AboutUs = () => {
  return (
    <>
      <div className="bg-[#d1fae5] w-fullmin-h-screen overflow-y-scroll snap-y snap-mandatory">
        <div className="w-full relative h-[400px] mt-25  flex justify-center items-center bg-gray-100 snap-start">
          <img
            // src="https://img.freepik.com/free-vector/teeth-dental-care-medical-background_1419-1932.jpg?t=st=1743675061~exp=1743678661~hmac=52a1e38417bd42ce60441ad1479b9b139e0fa1e5969cf343a40ce03b85fea1bc&w=996"
            src={About}
            alt="About Us"
            className="w-full h-full  object-cover"
          />
          <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-green-900 px-6 md:px-12">
            {/* Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl text-green-800 font-extrabold text-black-700 drop-shadow-lg animate-fadeInUp">
              Enhancing Dental Healthcare with{" "}
              <br className="hidden sm:block" /> Innovation & Technology
            </h1>

            {/* Subtext */}
            <p className="text-2xl  sm:text-lg md:text-xl mt-5  max-w-3xl text-gray-900 leading-relaxed animate-fadeInUp delay-200 text-start">
              Our " Dentist Management System " simplifies clinic operations,
              enhances patient experiences, and ensures seamless " appointment
              scheduling, records management, and treatment planning ". With
              innovation at our core, we empower dental professionals to focus
              on what matters most " delivering exceptional oral healthcare " .
            </p>

            {/* Call to Action Button */}
            <a
              href="/pricing"
              className="mt-6 px-6 py-3 text-lg font-semibold text-white bg-green-900 rounded-lg shadow-md hover:bg-green-700 hover:scale-105 transition-transform duration-300 animate-fadeInUp delay-400"
            >
              Learn More →
            </a>
          </div>
        </div>
        <h2 className="text-5xl font-bold text-green-900 text-center mb-0 my-12">
          OUR JOURNEY
        </h2>
        <div className="container mx-auto px-6 py-16 space-y-10">
          {/* Mission and Vision */}
          <div className="bg-white shadow-lg rounded-lg p-10 flex flex-col lg:flex-row items-center gap-10">
            <div className="lg:w-1/2 space-y-4">
              <h2 className="text-4xl font-bold">Mission</h2>
              <p className="text-lg text-gray-700 tracking-wide">
                "At Mansharp Technologies Pvt. Ltd., our mission is to leverage
                cutting-edge technology and innovative solutions to simplify
                business operations and drive growth. We aim to empower
                organizations with smarter, more efficient tools that streamline
                processes, enhance productivity, and deliver sustainable value.
                By focusing on customer-centric solutions and fostering an
                environment of continuous innovation, we aspire to be a trusted
                partner in transforming industries and driving digital
                excellence."
              </p>
            </div>
            <div className="lg:w-1/2 flex justify-center">
              <img
                src={mission}
                className="w-[80%] hover:scale-105 transition duration-300"
              />
            </div>
          </div>

          <div className="bg-white shadow-lg rounded-lg p-10 flex flex-col lg:flex-row-reverse items-center gap-10">
            <div className="lg:w-1/2 space-y-4">
              <h2 className="text-4xl font-bold">Vision</h2>
              <p className="text-lg text-gray-700 tracking-wide">
                "To become a globally recognized leader in technology solutions,
                enabling businesses of all sizes to navigate the complexities of
                the digital world with ease. We envision a future where Manasvi
                Technologies empowers enterprises through transformative, agile,
                and scalable technology that drives efficiency, sustainability,
                and long-term success."
              </p>
            </div>
            <div className="lg:w-1/2 flex justify-center">
              <img
                src={vision}
                className="w-[80%] hover:scale-105 transition duration-300"
              />
            </div>
          </div>

          {/* our story */}
          <div className="relative flex flex-col items-center px-10 bg-transparent">
            <h2 className="text-4xl text-green-900 font-extrabold text-center mt-0 my-10">
              Our Story
            </h2>

            {/* Timeline Container */}
            <div className="w-[90%] mx-auto ">
              <div className="absolute left-1/2 mt-9 lg:h-[91%] md:h-[95%] sm:h-[95%] w-[5px] bg-green-900"></div>
              {/* Timeline Items */}
              <div className="flex flex-col space-y-10 max-w-max">
                {/* Timeline Item 1 */}
                <div className="flex items-center w-full">
                  <div className="w-1/2 p-10">
                    <div className="bg-white shadow-lg rounded-lg p-6">
                      <h3 className="font-bold text-3xl mb-4 text-green-900">
                        Founded in <span className="font-medium">2023</span>{" "}
                      </h3>
                      <p className="text-green-800 break-word">
                        In 2023, Mansharp Technologies Pvt. Ltd. was founded
                        with a single vision: to revolutionize the way
                        businesses approach technology and operations. The
                        company was born out of a deep understanding of the
                        challenges faced by businesses in today’s rapidly
                        evolving technological landscape.
                      </p>
                    </div>
                  </div>
                  {/* Dot */}
                  <div className="w-10 flex justify-center z-10">
                    <div className="h-6 w-6 bg-green-500 rounded-full border-4 border-white"></div>
                  </div>
                  <div className="w-1/2 "></div>
                </div>

                {/* Timeline Item 2 */}
                <div className="flex items-center w-full">
                  <div className="w-1/2"></div>

                  <div className="w-10 flex justify-center z-10">
                    <div className="h-6 w-6 ml-1 bg-green-500 rounded-full border-4 border-white"></div>
                  </div>
                  <div className="w-1/2 p-6">
                    <div className="bg-white shadow-lg rounded-lg text-green-900 p-6">
                      <h3 className="font-bold text-3xl mb-4">
                        How the company grew
                      </h3>
                      <p className="text-green-800 break-words">
                        What began as a modest initiative has now evolved into a
                        company on a path to global recognition, driven by a
                        steadfast dedication to creating value through
                        technology. The name Manasvi—meaning "intelligent" or
                        "wise"—was chosen to reflect the company’s core
                        philosophy of intelligent solutions that simplify
                        complex problems.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Timeline Item 3 */}
                <div className="flex items-center w-full">
                  <div className="w-1/2 p-6">
                    <div className="bg-white shadow-lg rounded-lg p-6 text-green-900">
                      <h3 className="font-bold text-3xl mb-4">
                        Deep Dive into Mansharp Technologies{" "}
                      </h3>
                      <p className="text-green-800 break-words">
                        Mansharp Technologies Pvt. Ltd. is an Information
                        Technology company based in Indore, Madhya Pradesh,
                        India. Established on January 6, 2023, it operates as a
                        under the leadership of Director Arpit Jain.
                      </p>
                    </div>
                  </div>
                  {/* Dot */}
                  <div className="w-10 flex justify-center z-10">
                    <div className="h-6 w-6 bg-green-500 rounded-full border-4 border-white"></div>
                  </div>
                  <div className="w-1/2"></div>
                </div>

                {/* Timeline Item 4 */}
                <div className="flex items-center w-full">
                  <div className="w-1/2"></div>
                  {/* Dot */}
                  <div className="w-10 flex justify-center z-10">
                    <div className="h-6 w-6 ml-1 bg-green-500 rounded-full border-4 border-white"></div>
                  </div>
                  <div className="w-1/2 p-6">
                    <div className="bg-white shadow-lg rounded-lg p-6 text-green-900">
                      <h3 className="font-bold text-3xl mb-4">
                        Mansharp Technologies to a Full-Fledged SAAS Product
                      </h3>
                      <p className="text-green-800 break-words">
                        Transforming Mansharp Technologies into a SaaS provider
                        would leverage its existing skills in web development,
                        digital marketing, and UI/UX design, and provide a
                        scalable, subscription-based business model. By
                        developing a targeted product that solves customer
                        problems, integrating automated solutions, and scaling
                        effectively, Mansharp Technologies could position itself
                        as a key player in the SaaS market.
                      </p>
                    </div>
                  </div>
                </div>
                {/* Timeline Item 5 */}
                <div className="flex items-center w-full">
                  <div className="w-1/2 p-6">
                    <div className="bg-white  shadow-lg rounded-lg p-6 text-green-900">
                      <h3 className="font-bold text-3xl mb-4">
                        Scaled Mansharp Technologies to 400+ active users,{" "}
                        <span className="font-medium">2024</span>
                      </h3>

                      <div className="grid lg:grid-cols-2 space-y-2 mt-2 mb-2 text-green-900">
                        <div className="border-l-5 rounded-md border-green-800 p-2">
                          <p>+30</p>
                          <p>Retailer</p>
                        </div>
                        <div className="border-l-5 rounded-md border-green-800 p-2">
                          <p>+300</p>
                          <p>Suppliers</p>
                        </div>
                        <div className="border-l-5 rounded-md border-green-800 p-2">
                          <p>25 Crores +</p>
                          <p>Transaction Value</p>
                        </div>
                        <div className="border-l-5 rounded-md border-green-800 p-2">
                          <p>97%</p>
                          <p>Client Satisfaction</p>
                        </div>
                      </div>
                      <p className="text-gray-600 break-words">
                        Through innovation, user engagement, and strategic
                        scaling, they would have built a strong, loyal user
                        base, positioning themselves for future growth.
                      </p>
                    </div>
                  </div>
                  {/* Dot */}
                  <div className="w-10 flex justify-center z-10">
                    <div className="h-6 w-6 bg-green-500 rounded-full border-4 border-white"></div>
                  </div>
                  <div className="w-1/2"></div>
                </div>

                {/* Timeline Item 6 */}
                <div className="flex items-center w-full">
                  <div className="w-1/2"></div>
                  {/* Dot */}
                  <div className="w-10 flex justify-center z-10">
                    <div className="h-6 w-6 ml-1 bg-green-500 rounded-full border-4 border-white"></div>
                  </div>
                  <div className="w-1/2 p-6 text-green-900">
                    <div className="bg-white shadow-lg rounded-lg p-6">
                      <h3 className="font-bold text-3xl mb-4">
                        Innovation is our Future
                      </h3>
                      <p className="text-green-800 break-words">
                        The company might be involved in areas such as software
                        development, IT consulting, or tech product innovation,
                        aiming to stay ahead in a rapidly changing market. Their
                        goal is probably to offer solutions that are not only
                        efficient but also transformative, positioning
                        themselves as leaders in innovation for the future.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full flex justify-center mt-0 items-center snap-start px-4">
          <div className="bg-green-100 text-gray-800 py-10 px-5 text-center rounded-lg shadow-lg w-full max-w-full">
            <h2 className="text-2xl font-bold mb-6 text-center text-green-800">
              WHAT WE ARE DOING
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white p-10 rounded-lg flex flex-col items-center text-center shadow-md w-full min-h-[250px] transition-transform transform hover:scale-105 hover:shadow-xl border border-green-200"
                >
                  <div
                    className="text-5xl mb-6 text-green-600"
                    aria-hidden="true"
                  >
                    {feature.icon}
                  </div>
                  <p className="text-xl font-medium text-green-800">
                    {feature.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="w-full flex flex-col justify-center items-center snap-start">
          <h2 className="text-4xl font-bold text-green-900 text-center py-20">
            OUR HAPPY CLIENTS
          </h2>
          <div className="max-w-6xl w-full space-y-4">
            <div className="flex flex-col lg:flex-row items-center gap-6 mt-0">
              <img
                src="https://tgdentist.com/wp-content/uploads/2022/05/ccosmetic-dentistry.jpg"
                alt="Dr Mohender Narula"
                className="w-full max-w-xs h-auto object-cover rounded-lg shadow-lg  transition-transform duration-300 ease-in-out hover:scale-105"
              />
              <div className="bg-white p-4 rounded-lg shadow-lg w-full">
                <h3 className="text-2xl font-bold text-green-900">
                  Dr Mohender Narula
                </h3>
                <p className="  text-green-800">Founder and Chairperson</p>
                <p className="text-green-800 mt-2">
                  Dr Narula is the Chairperson and one of the founders of
                  MyDentalPlan Healthcare. He holds an MDS from AIIMS (India), a
                  Fellowship from the Harvard School of Dental Medicine (USA),
                  and a DMD from the Boston Dental School (USA).
                </p>
              </div>
            </div>
            <div className="flex flex-col lg:flex-row items-center gap-6">
              <div className="bg-white p-4 rounded-lg shadow-lg w-full">
                <h3 className="text-2xl font-bold text-green-900">
                  Dr Anandakrishna GN
                </h3>
                <p className="  text-green-800">Founder and Director</p>
                <p className="text-green-800 mt-2">
                  Dr Anandakrishna is the Director and one of the founders of
                  MyDentalPlan Healthcare. He is a graduate from the Govt.
                  Dental College (Bangalore) and completed his MDS in
                  Prosthodontics from the AB Shetty Memorial Institute of Dental
                  Sciences (Mangalore).
                </p>
              </div>
              <img
                src="https://th.bing.com/th/id/R.77f0708ccc4f2eca813fcdb0208d8440?rik=jaNgoR7%2buU4V6w&riu=http%3a%2f%2fwww.winningsmile.ph%2fwp-content%2fuploads%2f2018%2f01%2fsmile-is-perfect.jpg&ehk=UgsqLWA54fdkuG0JXiPQf9QWd0TIWXYKiwkNY2n5ux0%3d&risl=&pid=ImgRaw&r=0"
                alt="Dr Anandakrishna GN"
                className="w-full max-w-xs h-auto  rounded-lg shadow-lg object-cover transition-transform duration-300 ease-in-out hover:scale-105"
              />
            </div>
            <div className="flex flex-col lg:flex-row items-center gap-6 mb-5">
              <img
                src="https://th.bing.com/th/id/OIP.qt7HWQUY1oDKgjSiD39hTwHaE8?rs=1&pid=ImgDetMain"
                alt="Dr Mohender Narula"
                className="w-full max-w-xs h-auto rounded-lg shadow-lg object-cover transition-transform duration-300 ease-in-out hover:scale-105"
              />
              <div className="bg-white p-4 rounded-lg shadow-lg w-full">
                <h3 className="text-2xl font-bold text-green-900">
                  Dr Mohender Narula
                </h3>
                <p className="  text-green-800">Founder and Chairperson</p>
                <p className="text-green-800 mt-2">
                  Dr Narula is the Chairperson and one of the founders of
                  MyDentalPlan Healthcare. He holds an MDS from AIIMS (India), a
                  Fellowship from the Harvard School of Dental Medicine (USA),
                  and a DMD from the Boston Dental School (USA).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutUs;
