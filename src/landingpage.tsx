import './App.css';
import logo from './assets/Kiwana.jpg.png';

const features = [
  { icon: '📚', title: 'Cursos Gratuitos', desc: 'Acesso a cursos do Coursera, Code Free, YouTube e outras plataformas — organizados por nível e área.' },
  { icon: '💼', title: 'Vagas de Estágio e Emprego', desc: 'Vagas reais no mercado angolano e internacional, filtradas pela tua área e nível de experiência.' },
  { icon: '📄', title: 'CV Otimizado para Robots', desc: 'As empresas usam IA para filtrar candidatos. A Kiwana prepara o teu CV para passar nesses filtros automáticos.' },
  { icon: '🎙️', title: 'Entrevistas Simuladas', desc: 'Pratica primeiro com IA e depois com recrutadores reais. Chega à entrevista verdadeira com confiança.' },
  { icon: '🏫', title: 'Guia de Universidades', desc: 'Descobre onde estudar — ITEL, Simfotel e outras — com localização, cursos disponíveis e avaliações reais.' },
  { icon: '🧪', title: 'Ambiente de Trabalho Real', desc: 'Simula uma semana de trabalho com horários, tarefas e prazos reais para te preparares para o mundo profissional.' },
];

const steps = [
  { num: '1', title: 'Cria o teu perfil',       desc: 'Diz à Kiwana onde estás e o que queres alcançar. Ela cria o teu plano personalizado.' },
  { num: '2', title: 'Aprende ao teu ritmo',     desc: 'Acede a cursos gratuitos organizados por trilhas de conhecimento na área da TI.' },
  { num: '3', title: 'Constrói o teu portfólio', desc: 'A Kiwana orienta-te a organizar o teu portfólio e LinkedIn de forma profissional.' },
  { num: '4', title: 'Consegue o emprego',       desc: 'Aplica a vagas reais com o teu CV otimizado e entra no mercado de trabalho.' },
];

const tags = [
  { label: '🏅 Badges de conquista',    type: 'blue' },
  { label: '⚡ Pontos de XP',           type: 'purple' },
  { label: '🎮 Mini-jogos de código',   type: 'blue' },
  { label: '🗓️ Lembretes diários',     type: 'purple' },
  { label: '📌 Post-its de estudo',     type: 'blue' },
  { label: '🇦🇴 Cultura Geral Angola',  type: 'purple' },
];

const testimonials = [
  { initials: 'JP', name: 'João Pedro',     role: 'Estagiário de Redes — Luanda',    text: '"Não sabia nada de TI. A Kiwana mostrou-me que caminho seguir, onde estudar e como organizar o meu CV. Fiz o meu primeiro estágio em 4 meses!"' },
  { initials: 'AC', name: 'Ana Clotilde',   role: 'Desenvolvedora Junior — Benguela', text: '"A simulação de entrevista com IA foi incrível. Quando fui à entrevista real, estava super confiante. Fui contratada na primeira tentativa!"' },
  { initials: 'MT', name: 'Mário Teixeira', role: 'Estudante de Informática — ITEL',  text: '"Os mini-jogos de JavaScript tornaram o aprendizado divertido. Gravei os conceitos sem perceber. Nunca pensei que aprender a programar podia ser assim."' },
];

export default function App() {
  return (
    <>
      {/* NAVBAR */}
      <nav className="nav">
        <span className="logo">Kiwana</span>
        <ul className="nav-links">
          <li><a href="#funcionalidades">Funcionalidades</a></li>
          <li><a href="#como-funciona">Como funciona</a></li>
          <li><a href="#gamificacao">Gamificação</a></li>
          <li><a href="#depoimentos">Depoimentos</a></li>
        </ul>
        <a href="#comecar" className="btn btn-primary">Começar grátis</a>
      </nav>

      {/* HERO */}
      <section className="hero">

        {/* linha divisória vertical decorativa */}
        <div className="hero-vdivider" />

        {/* COLUNA ESQUERDA */}
        <div className="hero-content">
          <span className="hero-badge">
            <span className="hero-badge-dot" />
            Feito em Angola, para o mundo
          </span>
          <h1>
            A tua jornada na TI<br />
            <span className="highlight">começa aqui.</span>
          </h1>
          <p>
            Cursos gratuitos, vagas de emprego, CV otimizado e entrevistas simuladas —
            tudo numa só plataforma para cresceres na área da tecnologia.
          </p>
          <div className="hero-actions">
            <a href="#comecar" className="btn btn-primary">Criar conta grátis</a>
            <a href="#como-funciona" className="btn btn-outline">Ver como funciona</a>
          </div>
          <div className="hero-divider" />
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-num">500+</span>
              <span className="stat-label">Cursos disponíveis</span>
            </div>
            <div className="stat">
              <span className="stat-num">100%</span>
              <span className="stat-label">Gratuito</span>
            </div>
            <div className="stat">
              <span className="stat-num">24/7</span>
              <span className="stat-label">Suporte por IA</span>
            </div>
          </div>
        </div>

        {/* COLUNA DIREITA — card à direita */}
        <div className="hero-visual">

          {/* Bolhas flutuantes */}
          <div className="bubble bubble-1">✨ Aprender</div>
          <div className="bubble bubble-2">🚀 Crescer</div>
          <div className="bubble bubble-3">💼 Emprego</div>
          <div className="bubble bubble-4">📚 Cursos</div>
          <div className="bubble bubble-5">🤖 IA</div>

          {/* Card branco com logo */}
          <div className="logo-card">
            <div className="logo-card-inner">
              <img src={logo} alt="Kiwana" className="logo-card-img" />
              <div className="logo-card-pill">A tua plataforma de TI</div>
              <div className="logo-card-dots">
                <span /><span /><span />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FUNCIONALIDADES */}
      <section className="features" id="funcionalidades">
        <div className="section-header">
          <p className="section-label">O que oferecemos</p>
          <h2 className="section-title">Tudo o que precisas para entrar na TI</h2>
          <p className="section-sub">Da primeira linha de código ao teu primeiro emprego. A Kiwana acompanha-te em cada etapa.</p>
        </div>
        <div className="features-grid">
          {features.map((f, i) => (
            <div key={i} className="feature-card">
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="how" id="como-funciona">
        <div className="section-header">
          <p className="section-label">Passo a passo</p>
          <h2 className="section-title">Da entrada ao primeiro emprego</h2>
          <p className="section-sub">Um percurso claro para quem está a começar ou quer evoluir na área de tecnologia.</p>
        </div>
        <div className="steps">
          {steps.map((s, i) => (
            <div key={i} className="step">
              <div className="step-num">{s.num}</div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* GAMIFICAÇÃO */}
      <section className="gamification" id="gamificacao">
        <div className="gamif-grid">
          <div>
            <p className="section-label">Aprendizagem divertida</p>
            <h2 className="section-title">Aprender parece um jogo — porque é!</h2>
            <p className="section-sub">Badges, pontos de XP, desafios e mini-jogos de JavaScript para aprenderes a programar sem te aborrenceres.</p>
            <div className="gamif-tags">
              {tags.map((t, i) => (
                <span key={i} className={`tag tag-${t.type}`}>{t.label}</span>
              ))}
            </div>
          </div>
          <div className="gamif-visual">
            <p className="visual-label">Perfil do utilizador</p>
            <p className="greeting">👋 Olá, Maria!</p>
            <div className="bar-label"><span>XP total</span><span className="bar-value">720 / 1000</span></div>
            <div className="bar-bg"><div className="bar-fill" style={{ width: '72%' }} /></div>
            <div className="bar-label"><span>Trilha: Desenvolvimento Web</span><span className="bar-value">45%</span></div>
            <div className="bar-bg"><div className="bar-fill" style={{ width: '45%' }} /></div>
            <p className="badges-label">Badges conquistados</p>
            <div className="badge-row">
              <span className="badge">🥇 Primeiro Curso</span>
              <span className="badge">⚡ 7 dias seguidos</span>
              <span className="badge">💻 HTML Master</span>
            </div>
          </div>
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section className="testimonials" id="depoimentos">
        <div className="section-header">
          <p className="section-label">O que dizem</p>
          <h2 className="section-title">Histórias reais de crescimento</h2>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card">
              <div className="stars">★★★★★</div>
              <p>{t.text}</p>
              <div className="author">
                <div className="avatar">{t.initials}</div>
                <div>
                  <div className="author-name">{t.name}</div>
                  <div className="author-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="cta-section" id="comecar">
        <h2>Pronto para crescer na TI?</h2>
        <p>Junta-te à Kiwana hoje. É gratuito, é para ti e começa agora.</p>
        <a href="#" className="btn btn-primary">Criar conta grátis agora</a>
      </div>

      {/* FOOTER */}
      <footer className="footer">
        <span className="logo">Kiwana</span>
        <p>© 2026 Kiwana Solutions. Feito com 💜 em Angola.</p>
        <div className="footer-links">
          <a href="#">Privacidade</a>
          <a href="#">Termos</a>
          <a href="#">Contacto</a>
        </div>
      </footer>
    </>
  );
}