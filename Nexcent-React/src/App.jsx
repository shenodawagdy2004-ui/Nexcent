import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Clients from './components/Clients'
import Community from './components/Community'
import Feature from './components/Feature'
import Stats from './components/Stats'
import Testimonial from './components/Testimonial'
import Blog from './components/Blog'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Clients />
        <Community />
        <Feature />
        <Stats />
        <Testimonial />
        <Blog />
        <section className="closing-cta">
          <div className="container">
            <h2>Pellentesque suscipit<br />fringilla libero eu.</h2>
            <a className="button button-primary" href="#register">Get a Demo <span>↗</span></a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
