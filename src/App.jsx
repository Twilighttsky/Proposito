import './App.css'
import Login from './Login'
import { Link, Routes, Route } from 'react-router-dom'

function Home() {
  return (
    <>
      <header>
        <h1>Proposito do Inglês</h1>
        <button className="goLogin"> <Link  to="/login">   Fazer Login </Link> </button>
      </header>

      <section id="center">
        <div id="center-text">
          <h2>Aprenda Inglês de Forma Simples e Rápida</h2>
          <p>
            Método fácil e prático pra quem está começando do zero. Aprenda o básico do inglês em poucos meses, com aulas curtas e diretas ao ponto.
          </p>
          <button className='licoes'>Ver Lições</button>
        </div>
        <img src="/src/assets/Languages.jpg" alt="Online Languages" />
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="easy">
          <img className="icon" src="/src/assets/star.png" alt="estrela" />
          <h2>Fácil de usar</h2>
          <p>Interface simples e intuitiva. Não precisa de conhecimento em tecnologia</p>
        </div>

        <div id="ritmo">
          <img className="icon" src="/src/assets/web.png" alt="Global" />
          <h2>Aprenda no Seu Ritmo</h2>
          <p>Estude quando e onde quiser. Sem pressa, no seu tempo</p>
          
        </div>


        <div id="free">
          <img className="icon" src="/src/assets/group.png" alt="group" />
          <h2>100% Gratuito</h2>
          <p>Conteúdo completo sem custo. Aprenda inglês sem pagar nada.</p>
          
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
      <footer>
        
      </footer>
    </>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  )
}

export default App;
