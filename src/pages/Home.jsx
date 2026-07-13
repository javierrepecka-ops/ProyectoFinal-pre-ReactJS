import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import TeamSection from '../components/team/TeamSection.jsx'

function Home() {
  return (
    <>
      <Helmet>
        <title>Wilson Tenis Argentina | Raquetas, pelotas y colección RF</title>
        <meta
          name="description"
          content="Equipate como un campeón: raquetas, pelotas, raqueteros y la exclusiva colección RF de Roger Federer con tecnología Wilson."
        />
      </Helmet>

      <section className="hero-fullscreen">
        <img
          className="hero-fullscreen-bg"
          src="/img/hero.png"
          alt="Jugador de tenis Wilson"
        />
        <div className="hero-fullscreen-overlay" />

        <div className="hero-fullscreen-content">
          <span>Wilson Tenis Argentina</span>
          <h1>Equipate como un campeón</h1>
          <p>
            Raquetas, pelotas, raqueteros y la exclusiva colección RF de Roger
            Federer. Tecnología de élite para llevar tu juego al siguiente nivel.
          </p>
          <div className="hero-actions">
            <Link className="button" to="/productos">
              Ver catálogo
            </Link>
            <Link className="button button-outline button-light" to="/rf">
              Colección RF
            </Link>
          </div>
        </div>
      </section>

      <TeamSection />
    </>
  )
}

export default Home
