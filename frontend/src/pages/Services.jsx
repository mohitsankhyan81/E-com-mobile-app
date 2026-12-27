
import React from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../component/navbar'
import Footer from '../component/Footer'

const services = [
  {
    number: '01',
    title: 'Smartphone Sales',
    desc: 'Latest smartphones from top brands.',
    icon: (
      <path d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z M11 18h2" />
    )
  },
  {
    number: '02',
    title: 'Best Price Deals',
    desc: 'Get your favourite phone at great prices.',
    icon: (
      <path d="M12 2v20m5-15H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    )
  },
  {
    number: '03',
    title: 'Exclusive Gifts',
    desc: 'Enjoy exciting gifts with your purchase.',
    icon: (
      <path d="M20 12v10H4V12m-2-5h20v5H2zm10 0v15m0-15H7.5a2.5 2.5 0 1 1 2.5-2.5L12 7Zm0 0h4.5A2.5 2.5 0 1 0 14 4.5L12 7Z" />
    )
  },
  {
    number: '04',
    title: 'Mobile Repair',
    desc: 'Reliable solutions for your phone.',
    icon: (
      <path d="m14.7 6.3 3 3-9.4 9.4H5v-3.3l9.7-9.1ZM13 8l3 3" />
    )
  },
  {
    number: '05',
    title: 'Expert Guidance',
    desc: 'Find the right phone for your needs.',
    icon: (
      <path d="M12 18h.01M9.09 9a3 3 0 1 1 5.82 1c-1.5 1-2.91 1.5-2.91 3.5M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" />
    )
  },
  {
    number: '06',
    title: 'Customer Support',
    desc: 'Here to help before and after purchase.',
    icon: (
      <path d="M3 14v-3a9 9 0 0 1 18 0v3M3 13h4v7H5a2 2 0 0 1-2-2v-5Zm18 0h-4v7h2a2 2 0 0 0 2-2v-5Zm-4 8a5 5 0 0 1-5 2h-1" />
    )
  }
]

const Services = () => {
  return (
    <>
    <Navbar/>
    <section className="bg-gray-50 px-4 pt-5 pb-5">

      {/* Header */}
      <div className="mb-5">
        <p className="text-[10px] font-semibold tracking-[3px] text-blue-600 mb-1">
          WHAT WE DO
        </p>

        <h2 className="text-2xl font-bold text-gray-900">
          Our Services<span className="text-blue-600">.</span>
        </h2>

        <p className="text-xs text-gray-500 mt-1">
          Everything you need, all in one place.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-2 gap-3">
        {services.map((service) => (
          <div
            key={service.number}
            className="bg-white rounded-xl border border-gray-100 p-3.5 shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5 text-blue-600"
                >
                  {service.icon}
                </svg>
              </div>

              <span className="text-[10px] text-gray-300 font-semibold">
                {service.number}
              </span>
            </div>

            <h3 className="text-[13px] font-bold text-gray-900">
              {service.title}
            </h3>

            <p className="text-[10px] text-gray-500 mt-1 leading-4">
              {service.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="mt-5 bg-[#111827] rounded-2xl p-5">
        <p className="text-[10px] tracking-widest text-blue-400 font-semibold mb-2">
          PHONOL.
        </p>

        <h3 className="text-xl font-bold text-white leading-tight">
          Looking for a
          <br />
          New Smartphone?
        </h3>

        <p className="text-xs text-gray-400 mt-2">
          Explore our collection and find your perfect match.
        </p>

        <Link
          to="/product"
          className="inline-flex items-center gap-2 bg-white text-gray-900 rounded-lg px-4 py-2.5 mt-4 text-xs font-semibold"
        >
          Explore Products <span>→</span>
        </Link>
      </div>

    </section>
    <Footer/>
    </>
  )
}

export default Services
