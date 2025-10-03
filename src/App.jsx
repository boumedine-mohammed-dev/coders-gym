
import Hero from './components/Hero/Hero'
import Navbar from './components/Navbar/Navbar'
import BgImage from './assets/background.png'
import Equipments from './components/Equipments/Equipments'
import Banner from './components/Banner/Banner'
import image1 from './assets/2 (1).png'
import image2 from './assets//3 (1).png'
import TabComp from './components/Tab/TabComp'
import Testimonials from './components/Testimonials/Testimonials'
import Banner2 from './components/Banner/Banner2'
import Footer from './components/Footer/Footer'
function App() {
  const banner1 = {
    title: "The Importants To Take Care Of Yourself",
    image: image1,
    subtitle: "The Importants To Take Care Of Yourself Lorem ipsum dolor sit amet consectetur, adipisicing elit. Id nam obcaecati sequi odio dolore officia magni reiciendis, architecto, eos, aut asperiores reprehenderit quas rerum omnis facilis quam eius doloribus maxime! Lorem ipsum, dolor sit amet consectetur adipisicing elit. Beatae vero inventore assumenda ducimus alias doloribus",
    link: "#"
  }
  const banner2 = {
    title: "The Importants To Take Care Of Yourself",
    image: image2,
    subtitle: "The Importants To Take Care Of Yourself Lorem ipsum dolor sit amet consectetur, adipisicing elit. Id nam obcaecati sequi odio dolore officia magni reiciendis, architecto, eos, aut asperiores reprehenderit quas rerum omnis facilis quam eius doloribus maxime! Lorem ipsum, dolor sit amet consectetur adipisicing elit. Beatae vero inventore assumenda ducimus alias doloribus",
    link: "#"
  }

  const bgStayle = {
    backgroundImage: `url(${BgImage})`,
    backgroundRepeat: 'no-repeat',
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
  }

  return (
    <div className='overflow-x-hidden'>
      <div style={bgStayle}>
        <Navbar />
        <Hero />
      </div>
      <Equipments />
      <Banner {...banner1} />
      <TabComp />
      <Banner {...banner2} />
      <Testimonials />
      <Banner2 />
      <Footer />
    </div>
  )
}

export default App