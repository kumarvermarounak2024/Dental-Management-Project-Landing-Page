import { useState } from "react";
import { Link } from "react-router-dom";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

export default function Pricing() {
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [openFAQ, setOpenFAQ] = useState(null);

    const faqs = [
        {
            question: "How does it work?",
            answer: "DentalCare Software streamlines your dental practice operations with:\n- Patient Management: Easily manage patient records, appointments, and treatment plans in one secure platform.\n- Appointment Scheduling: Use our intuitive calendar to schedule, reschedule, and send appointment reminders.\n- Billing and Invoicing: Generate and manage invoices, process payments, and track financial records efficiently.\n- Electronic Health Records (EHR): Access and update patient health records with ease, ensuring accurate and up-to-date information.\n- Treatment Planning: Create detailed treatment plans and track patient progress over time.\n- Communication Tools: Enhance patient communication with built-in messaging and automated reminder systems.\n- Analytics and Reporting: Gain insights into your practice’s performance with comprehensive reports and analytics.\n- Simply integrate DentalCare into your practice, customize it to your needs, and start experiencing a more efficient and organized workflow.",
        },
        { question: "Who can use DentalCare?", answer: "DentalCare is designed for dental professionals, including dentists, dental hygienists, and administrative staff in dental practices of all sizes." },
        { question: "How do I schedule appointments using DentalCare?", answer: "You can schedule appointments by accessing the calendar feature in DentalCare. Select an available time slot, enter patient details, and confirm the appointment. The Software will automatically update and send reminders to patients." },
        { question: "Can DentalCare manage patient records?", answer: "Yes, DentalCare allows you to manage comprehensive patient records, including medical history, treatment plans, X-rays, and other essential documents. All data is stored securely and can be accessed easily." },
        { question: "What should I do if I encounter a technical issue?", answer: "If you encounter a technical issue, please contact our support team immediately. You can reach us via phone, email, or live chat. Additionally, you can refer to the troubleshooting section in the user manual for common issues and solutions." },
        { question: "Is my data secure with DentalCare?", answer: "Absolutely. DentalCare uses advanced encryption protocols to ensure all patient and practice data is secure. We comply with HIPAA regulations to protect patient privacy and ensure data security." },
        { question: "How does DentalCare handle data backups?", answer: "DentalCare performs automatic backups daily to ensure your data is always protected. You can also configure manual backups according to your practice’s needs." }
    ];

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-[#d1fae5] to-white p-6 ">
            <h1 className="text-4xl mt-22 font-bold text-gray-800">Our Plans</h1>
            <p className="text-gray-600 text-center max-w-xl mb-10">
                Pick a plan that fits your requirements and start growing today!
            </p>
            {/* <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-10 w-full max-w-8xl">
                {[

                    {
                        title: "Monthly",
                        price: "₹499/-",
                        oldPrice: "₹999/-",
                        desc: "Affordable monthly plan for dental professionals with essential services and support.",
                        features: [
                            "50% Discount – Limited Time!",
                            "1 Walkthrough Video (Raw provided by client)",
                            "Basic Appointment Page (HTML only)",
                            "Monthly Maintenance Support",
                            "Referral Bonus – ₹100 per referral",
                        ],
                    },
                    {
                        title: "Quarterly",
                        price: "₹1,199/-",
                        oldPrice: "₹2,399/-",
                        desc: "Best for short-term planning — covers 3 months of service with bonus support.",
                        features: [
                            "50% Discount – Save More!",
                            "1 Walkthrough Video (Edited)",
                            "2-Page React Appointment Website",
                            "3 Months Maintenance Included",
                            "Referral Bonus – ₹200 per referral",
                        ],
                    },
                    {
                        title: "Half Yearly",
                        price: "₹2,099/-",
                        oldPrice: "₹4,199/-",
                        desc: "Six-month package at a discounted rate for consistent marketing and tech support.",
                        features: [
                            "50% Discount – Long-Term Value!",
                            "1 Edited Walkthrough Video + Revisions",
                            "2-Page React Appointment Website",
                            "6 Months Free Maintenance",
                            "Priority Support",
                            "Referral Bonus – ₹300 per referral",
                        ],
                    },
                    {
                        title: "Life Time",
                        price: "₹5,499/-",
                        oldPrice: "₹10,999/-",
                        desc: "Lifetime access for just ₹6000 (excluding domain charges). One-time investment with ongoing benefits.",
                        features: [
                            "One-Time Payment – Lifetime Access!",
                            "1 Premium Edited Video + Revisions",
                            "2-Page React Appointment Website",
                            "1 Year Free Maintenance",
                            "Lifetime Priority Support",
                            "Exclusive Premium Video",
                            "Referral Bonus – ₹500 per referral",
                        ],
                    },
                ].map((plan, index) => (
                    <div
                        key={index}
                        className="bg-white p-6 rounded-2xl shadow-lg text-center hover:shadow-2xl hover:scale-105 transition-all duration-300 ease-in-out transform cursor-pointer"
                    >
                        <p className="text-2xl font-bold text-blue-600">{plan.price}</p>
                        {plan.oldPrice && <p className="text-red-500 text-xl font-semibold line-through">{plan.oldPrice}</p>}
                        <h2 className="text-lg font-semibold mt-3">{plan.title}</h2>
                        <p className="text-gray-600 text-sm mt-1 mb-4">{plan.desc}</p>
                        <ul className="text-left text-gray-700 text-sm space-y-2 min-h-[180px]">
                            {plan.features.map((feature, i) => (
                                <li key={i}>✔ {feature}</li>
                            ))}
                        </ul>

                        <div className="flex gap-2 justify-center mt-4">
                            <Link
                                to="/registration"
                                state={{ amount: plan.price, plan: plan.title }}
                                className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition duration-200"
                            >
                                Checkout
                            </Link>
                            <Link
                                to="/contact-us"
                                className="bg-teal-200 text-teal-800 py-2 px-4 rounded-md hover:bg-teal-300 transition duration-200 ml-2"
                            >
                                Contact Us
                            </Link>
                        </div>
                    </div>
                ))}
            </div> */}
<div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-10 w-full max-w-8xl">
  {[
    {
      title: "Monthly",
      price: "₹499/-",
      oldPrice: "₹999/-",
      desc: "Affordable monthly plan for dental professionals with essential services and support.",
      features: [
        "50% Discount – Limited Time!",
        "1 Walkthrough Video (Raw provided by client)",
        "Basic Appointment Page (HTML only)",
        "Monthly Maintenance Support",
        "Referral Bonus – ₹100 per referral",
      ],
    },
    {
      title: "Quarterly",
      price: "₹1,199/-",
      oldPrice: "₹2,399/-",
      desc: "Best for short-term planning — covers 3 months of service with bonus support.",
      features: [
        "50% Discount – Save More!",
        "1 Walkthrough Video (Edited)",
        "2-Page React Appointment Website",
        "3 Months Maintenance Included",
        "Referral Bonus – ₹200 per referral",
      ],
    },
    {
      title: "Half Yearly",
      price: "₹2,099/-",
      oldPrice: "₹4,199/-",
      desc: "Six-month package at a discounted rate for consistent marketing and tech support.",
      features: [
        "50% Discount – Long-Term Value!",
        "1 Edited Walkthrough Video + Revisions",
        "2-Page React Appointment Website",
        "6 Months Free Maintenance",
        "Priority Support",
        "Referral Bonus – ₹300 per referral",
      ],
    },
    {
      title: "Life Time",
      price: "₹5,499/-",
      oldPrice: "₹10,999/-",
      desc: "Lifetime access for just ₹6000 (excluding domain charges). One-time investment with ongoing benefits.",
      features: [
        "One-Time Payment – Lifetime Access!",
        "1 Premium Edited Video + Revisions",
        "2-Page React Appointment Website",
        "1 Year Free Maintenance",
        "Lifetime Priority Support",
        "Exclusive Premium Video",
        "Referral Bonus – ₹500 per referral",
      ],
    },
  ].map((plan, index) => (
    <div
      key={index}
      className="bg-white p-6 rounded-2xl shadow-lg text-center hover:shadow-2xl hover:scale-105 transition-all duration-300 ease-in-out transform cursor-pointer flex flex-col justify-between"
    >
      <div>
        <p className="text-2xl font-bold text-blue-600">{plan.price}</p>
        {plan.oldPrice && (
          <p className="text-red-500 text-xl font-semibold line-through">{plan.oldPrice}</p>
        )}
        <h2 className="text-lg font-semibold mt-3">{plan.title}</h2>
        <p className="text-gray-600 text-sm mt-1 mb-4">{plan.desc}</p>
        <ul className="text-left text-gray-700 text-sm space-y-2 min-h-[180px]">
          {plan.features.map((feature, i) => (
            <li key={i}>✔ {feature}</li>
          ))}
        </ul>
      </div>

      <div className="flex gap-2 justify-center mt-6">
        <Link
          to="/registration"
          state={{ amount: plan.price, plan: plan.title }}
          className="bg-blue-500 text-white w-32 h-10 flex items-center justify-center rounded-md hover:bg-blue-600 transition duration-200"
        >
          Checkout
        </Link>
        <Link
          to="/contact-us"
          className="bg-teal-200 text-teal-800 w-32 h-10 flex items-center justify-center rounded-md hover:bg-teal-300 transition duration-200"
        >
          Contact Us
        </Link>
      </div>
    </div>
  ))}
</div>

            <div className="text-center mt-30">
                <h2 className="text-3xl font-bold text-black">Frequently Asked Questions</h2>
                <p className="text-gray-600 mt-15">
                    Discover the transformative magic of DentalCare, simple designs that elevate your Dental Hospital.
                    Learn more today!
                </p>
            </div>

            {/* FAQ Section with Image on the Left and Questions on the Right */}
            <div className="mt-16 w-full max-w-6xl flex flex-col sm:flex-row items-center sm:items-start justify-between space-y-8 sm:space-y-0 sm:space-x-6">
                {/* Left Image Section */}
                <div className="w-full sm:w-1/2 flex justify-center items-center">
                    <img
                        src="https://dentalguru.software/static/media/faqs.187fa40f8f82d2ea1863.png"
                        alt="Dental Care Image"
                        className="w-full max-w-[90%] sm:max-w-[600px] h-auto rounded-lg shadow-lg"
                    />
                </div>

                {/* Right FAQ Section */}
                <div className="w-full sm:w-1/2 px-4">
                    <div className="flex flex-col items-start space-y-4">
                        {faqs.map((faq, index) => (
                            <div key={index} className="w-full bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition">
                                <div
                                    className="flex justify-between items-center cursor-pointer"
                                    onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                                >
                                    <h3 className="text-lg font-semibold">{faq.question}</h3>
                                    {openFAQ === index ? <FaChevronUp /> : <FaChevronDown />}
                                </div>
                                {openFAQ === index && <p className="mt-2 text-gray-600 whitespace-pre-line">{faq.answer}</p>}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
