import Footer from "../component/Footer"
import Navbar from "../component/navbar"
import HeroSection from "../Home/HeroSection"
import Products from "../Home/Products"
import Service from "../Home/Service"

const Home = () => {
  return (
    <div>
      <Navbar/>
      <HeroSection/>
      <Products/>
      <Service/>
      <Footer/>
    </div>
  )
}

export default Home