
import React from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../component/navbar'
import Footer from '../component/Footer'

const About = () => {
  return (
    <>
    <Navbar/>
    <section className="bg-gray-50 px-4 pt-5 pb-5">

      {/* Header */}
      <div className="mb-5">
        <p className="text-[10px] font-semibold tracking-[3px] text-blue-600 mb-1">
          GET TO KNOW US
        </p>

        <h2 className="text-2xl font-bold text-gray-900">
          About Phonol<span className="text-blue-600">.</span>
        </h2>
      </div>

      {/* About Shop */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm mb-4">

        <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center mb-3">
          <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M5 10v10h14V10M3 10l2-6h14l2 6M9 20v-6h6v6" />
          </svg>
        </div>

        <h3 className="text-lg font-bold text-gray-900 mb-2">
          Your Trusted Mobile Store
        </h3>

        <p className="text-xs text-gray-500 leading-5">
          At Phonol, we bring you the latest smartphones at competitive prices.
          From premium brands to budget-friendly options, find the right phone
          with quality service and a better shopping experience.
        </p>

      </div>

      {/* Exclusive Offers */}
      <div className="bg-[#111827] rounded-2xl p-4 mb-4 relative overflow-hidden">

        <div className="relative z-10">
          <p className="text-[10px] text-blue-400 font-semibold tracking-widest mb-2">
            EXCLUSIVE OFFERS
          </p>

          <h3 className="text-xl font-bold text-white leading-tight">
            More Deals.
            <br />
            More Reasons to Shop.
          </h3>

          <p className="text-xs text-gray-300 mt-2 leading-5">
            Enjoy special prices, exciting gifts and great deals on your
            favourite smartphones.
          </p>

          <Link
            to="/product"
            className="inline-flex items-center gap-2 mt-4 bg-white text-gray-900 px-4 py-2.5 rounded-lg text-xs font-semibold"
          >
            Explore Products
            <span>→</span>
          </Link>
        </div>

        <div className="absolute -right-8 -bottom-10 w-36 h-36 rounded-full border-[22px] border-blue-500/10" />
      </div>

      {/* Why Choose Us */}
      <div className="mb-5">
        <h3 className="text-base font-bold text-gray-900 mb-3">
          Why Shop With Us?
        </h3>

        <div className="grid grid-cols-2 gap-3">

          <div className="bg-white rounded-xl p-3 border border-gray-100">
            <span className="text-blue-600 text-lg font-bold">01</span>
            <h4 className="text-xs font-bold text-gray-900 mt-2">
              Best Prices
            </h4>
            <p className="text-[10px] text-gray-500 mt-1">
              Great value on smartphones.
            </p>
          </div>

          <div className="bg-white rounded-xl p-3 border border-gray-100">
            <span className="text-blue-600 text-lg font-bold">02</span>
            <h4 className="text-xs font-bold text-gray-900 mt-2">
              Free Gifts
            </h4>
            <p className="text-[10px] text-gray-500 mt-1">
              Exciting gifts on purchases.
            </p>
          </div>

          <div className="bg-white rounded-xl p-3 border border-gray-100">
            <span className="text-blue-600 text-lg font-bold">03</span>
            <h4 className="text-xs font-bold text-gray-900 mt-2">
              Phone Repairs
            </h4>
            <p className="text-[10px] text-gray-500 mt-1">
              Reliable repair services.
            </p>
          </div>

          <div className="bg-white rounded-xl p-3 border border-gray-100">
            <span className="text-blue-600 text-lg font-bold">04</span>
            <h4 className="text-xs font-bold text-gray-900 mt-2">
              Friendly Support
            </h4>
            <p className="text-[10px] text-gray-500 mt-1">
              Here to help you choose.
            </p>
          </div>

        </div>
      </div>

      {/* Visit Shop CTA */}
      <div className="bg-blue-600 rounded-2xl p-5 text-center">

        <h3 className="text-xl font-bold text-white">
          Come Visit Our Store
        </h3>

        <p className="text-xs text-blue-100 mt-2 leading-5">
          Explore smartphones, discover exclusive deals and experience
          shopping with us.
        </p>

        <a
          href="https://www.google.com/maps/search/?api=1&query=mobile+phone+shop"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-4 bg-white text-blue-600 px-5 py-2.5 rounded-lg text-xs font-bold"
        >
          Visit Our Shop →
        </a>

      </div>

    </section>
    <Footer/>
    </>
  )
}

export default About
