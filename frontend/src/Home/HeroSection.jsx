
import React from 'react'
import { Link } from 'react-router-dom'
import heroImage from '../assets/heroimage.jpg'

const HeroSection = () => {
  return (
    <section className="px-3 sm:px-5 lg:px-10 py-4 md:py-6">

      <div className="max-w-7xl mx-auto bg-gray-100 rounded-2xl overflow-hidden">

        <div className="grid grid-cols-1 md:grid-cols-2 items-center">

          {/* Image - Top on Mobile, Right on Tablet/Desktop */}
          <div className="order-1 md:order-2 h-[230px] sm:h-[300px] md:h-[380px] lg:h-[450px] p-3 sm:p-5">
            <img
              src={heroImage}
              alt="Smartphone photography"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>

          {/* Content - Bottom on Mobile, Left on Tablet/Desktop */}
          <div className="order-2 md:order-1 px-6 sm:px-8 md:px-8 lg:px-14 py-8 md:py-10 lg:py-14">

            <p className="text-blue-600 font-semibold tracking-widest text-xs sm:text-sm mb-3">
              DISCOVER PHONOL
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4">
              Capture Every Moment
              <span className="text-blue-600"> Beautifully.</span>
            </h1>

            <p className="text-gray-500 text-sm sm:text-base leading-7 mb-6 max-w-lg">
              Explore the latest smartphones with powerful cameras,
              stunning designs and amazing performance.
            </p>

            <Link
              to="/product"
              className="inline-block bg-blue-600 text-white px-7 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Shop Now →
            </Link>

          </div>

        </div>
      </div>

    </section>
  )
}

export default HeroSection
