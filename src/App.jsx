import './App.css'
import Login from './Login'
import { Link, Routes, Route } from 'react-router-dom'

function Home() {
  return (
    <>
      <header>
        <img id='logo' src="/src/assets/LogoRefatorada.png" alt="Logo" />
        <button className="goLogin"> <Link  to="/login">   Fazer Login </Link> </button>
      </header>

      <section id="center">
        <div id="center-text">
          <h2>Inglês com Propósito</h2>
          <p>
            Método fácil e prático pra quem está começando do zero. Aprenda o básico do inglês em poucos meses, com aulas curtas e diretas ao ponto. Comece sua jornada com propósito:
          </p>
          <div className="button-container">
            <button className='iniciar'><Link to="/login">Começar</Link> </button>
            <button className='iniciar' id='zap'>Falar no Whatsapp</button>
          </div>
        </div>
        
      
      </section>

      <div className="ticks"></div>

      <section id="next-steps">

      <div className="apresentacao">
        <h1>Nosso método</h1>
        <p>Mais que aulas — uma jornada com fé, comunidade e prática diária.</p>
      </div>

      <div className="features-container">
        <div id="easy">
          <img className="icon" src="/src/assets/star.png" alt="estrela" />
          <h2>Quizzes</h2>
          <p>Pequenos desafios após cada lição para fixar gramática e vocabulário com leveza</p>
        </div>

        <div id="ritmo">
          <img className="icon" src="/src/assets/web.png" alt="Global" />
          <h2>Aprenda com música</h2>
          <p>Letras, pronúncia e tradução de músicas em inglês para treinar o ouvido</p>
        </div>


        <div id="free">
          <img className="icon" src="/src/assets/group.png" alt="group" />
          <h2>Hibrido e 100% Gratuito</h2>
          <p>Conteúdo completo sem custo, aprenda inglês sem pagar nada. Estude quando e onde quiser, no seu tempo.</p>
          
        </div>
      </div>
      </section>

      <section className='quiz'>
        <h3>Pronto para testar seu nivel?</h3>
        <p>5 perguntas curtas para testar o seu conhecimento de forma divertida e rápida</p>
        <button className='iniciar'><Link to="/login">Fazer o Quiz</Link> </button>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>

      <footer>
       <p className='copyright'>© 2026 Propósito · Inglês com Propósito</p>
       <nav>
         
         <a href="">Sobre</a>
         <a href="">Contato</a>
         <a href="">Termos de Uso</a>
       </nav>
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
