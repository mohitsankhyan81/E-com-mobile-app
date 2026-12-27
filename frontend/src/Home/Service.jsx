
import React from "react";

const services = [
  {
    title: "Best Prices",
    description: "Smartphones at better prices.",
    icon: (
      <path d="M20 13V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8M16 19l2 2 4-4M8 9h.01" />
    ),
  },
  {
    title: "Free Gifts",
    description: "Exciting gifts on purchases.",
    icon: (
      <>
        <rect x="3" y="9" width="18" height="12" rx="2" />
        <path d="M12 9v12M3 13h18M12 9H7.5a2.5 2.5 0 1 1 2.5-2.5L12 9Zm0 0h4.5A2.5 2.5 0 1 0 14 6.5L12 9Z" />
      </>
    ),
  },
  {
    title: "Phone Repair",
    description: "Reliable repair solutions.",
    icon: (
      <path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18v3h3l5.3-5.3a5 5 0 0 0 6.4-6.4L14 13l-3-3 3.7-3.7Z" />
    ),
  },
  {
    title: "Customer Support",
    description: "We're always here to help.",
    icon: (
      <>
        <path d="M3 14v-3a9 9 0 0 1 18 0v3" />
        <rect x="3" y="13" width="4" height="7" rx="2" />
        <rect x="17" y="13" width="4" height="7" rx="2" />
        <path d="M17 20a5 5 0 0 1-5 2h-1" />
      </>
    ),
  },
  {
    title: "Quality Assured",
    description: "Trusted products, every time.",
    icon: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
  {
    title: "Easy Shopping",
    description: "A smooth buying experience.",
    icon: (
      <>
        <path d="M3 6h11v12H3zM14 10h4l3 4v4h-7z" />
        <circle cx="7.5" cy="20" r="2" />
        <circle cx="17.5" cy="20" r="2" />
      </>
    ),
  },
];

const Service = () => {
  return (
    <section className="w-full bg-white px-4 pt-6 pb-5">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="mb-5">
          <p className="text-[10px] font-semibold tracking-[3px] text-blue-600 mb-1.5">
            WHAT WE OFFER
          </p>

          <h2 className="text-[25px] font-bold text-gray-900 leading-tight">
            Our Services<span className="text-blue-600">.</span>
          </h2>

          <p className="text-xs text-gray-500 mt-1">
            More value. Better service.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-2 gap-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="border border-gray-100 rounded-xl p-3.5 min-h-[101px] shadow-sm"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5 text-blue-600 mb-3"
              >
                {service.icon}
              </svg>

              <h3 className="text-[13px] font-semibold text-gray-900">
                {service.title}
              </h3>

              <p className="text-[10px] text-gray-500 mt-1 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-5 rounded-xl bg-[#101927] px-4 py-4">
          <p className="text-[10px] tracking-widest text-blue-400 mb-2">
            PHONOL.
          </p>

          <h3 className="text-[17px] font-bold text-white leading-snug">
            Better Phones.
            <br />
            Better Experience.
          </h3>
        </div>

      </div>
    </section>
  );
};

export default Service;
