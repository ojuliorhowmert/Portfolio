import { useEffect, useState } from 'react'
import './App.css'
import './hover.css'

type Language = 'pt' | 'en'

const skills = ['HTML', 'CSS', 'JavaScript', 'Python', 'React', 'NodeJS', '.NET', 'C#', 'GIT', 'WordPress', 'Google Ads', 'Meta Ads', 'TikTok Ads', 'Figma', 'Photoshop', 'Illustrator', 'Google Analytics']

const content = {
  pt: {
    nav: ['Sobre', 'Atuação', 'Projetos', 'Contato'],
    greeting: 'Olá, eu sou', subtitle: 'TI · Marketing · Produto digital', intro: 'Uno tecnologia, criatividade e estratégia para transformar ideias em experiências digitais que geram resultado.', work: 'Conheça meu trabalho', talk: 'Vamos conversar',
    aboutIndex: '01 / SOBRE', aboutTitle: <>Mais do que<br /><em>ferramentas.</em></>, aboutLead: 'Sou especialista em TI e Marketing, com experiência em desenvolvimento web, tráfego pago, design e análise de dados.', aboutText: 'Gosto de conectar visão analítica e criatividade para apoiar projetos, otimizar processos e criar soluções digitais que fazem sentido para pessoas e negócios.', stats: ['clientes atendidos', 'países alcançados', 'anos de experiência'],
    servicesIndex: '02 / O QUE EU FAÇO', servicesTitle: <>Do plano à<br /><em>execução.</em></>, services: [['Marketing de performance', 'Campanhas, tráfego pago, tags, pixels e otimizações guiadas por métricas.'], ['Web & UX/UI', 'Sites, landing pages e protótipos que equilibram estética, usabilidade e conversão.'], ['Dados & estratégia', 'Dashboards, relatórios e processos que transformam informação em decisão.']],
    projectsIndex: '03 / PROJETOS', projectsTitle: <>Trabalho com<br /><em>propósito.</em></>, projectsIntro: 'Uma seleção das frentes em que transformo desafios em soluções digitais.', projects: [['Marketing · Performance', 'Estratégia digital', 'Campanhas orientadas por dados, com planejamento, execução e otimização para transformar investimento em crescimento.', ['Google Ads', 'Meta Ads', 'Métricas']], ['Web · UX/UI', 'Sites & experiências', 'Criação de sites e landing pages que conectam identidade visual, clareza de mensagem e conversão.', ['HTML', 'CSS', 'JavaScript', 'Figma']], ['Analytics · Dashboards', 'Dados que decidem', 'Organização de dados, acompanhamento de indicadores e relatórios para tornar os próximos passos mais claros.', ['Dashboards', 'Google Search', 'Relatórios']]],
    experienceIndex: '04 / EXPERIÊNCIA', experienceTitle: <>Construindo<br /><em>na prática.</em></>, experiences: [['2023 — atual', 'Agência Bird', 'Gestor de Marketing', 'Fundador e responsável pela operação de uma agência própria de marketing digital, atendendo mais de 60 clientes em 3 países.'], ['2026', 'Fábrica Criativa', 'Assistente de Marketing', 'Gestão de tráfego pago em Meta Ads, Google Ads e TikTok Ads, com estruturação de dashboards e relatórios.'], ['2025', 'GMP Company', 'Gerente de Tráfego', 'Gerenciamento simultâneo de campanhas para uma carteira com mais de 30 clientes, com análise e otimização contínua.'], ['2022 — 2024', 'Selafort', 'Assistente de TI e Marketing', 'Suporte a projetos internos, campanhas de tráfego pago, administração de redes sociais e cobertura de eventos corporativos.']],
    skillsIndex: '05 / SKILLS', contactIndex: '06 / CONTATO', contactTitle: <>Vamos criar algo<br /><em>relevante?</em></>, location: 'Conselheiro Lafaiete — MG', footer: 'Especialista em TI e Marketing', vertical: 'TECNOLOGIA + ESTRATÉGIA + CRIATIVIDADE'
  },
  en: {
    nav: ['About', 'What I do', 'Projects', 'Contact'],
    greeting: 'Hello, I am', subtitle: 'IT · Marketing · Digital product', intro: 'I bring technology, creativity and strategy together to turn ideas into digital experiences that deliver results.', work: 'See my work', talk: "Let's talk",
    aboutIndex: '01 / ABOUT', aboutTitle: <>More than<br /><em>tools.</em></>, aboutLead: 'I am an IT and Marketing specialist with experience in web development, paid media, design and data analysis.', aboutText: 'I connect analytical thinking and creativity to support projects, optimize processes and create digital solutions that make sense for people and businesses.', stats: ['clients served', 'countries reached', 'years of experience'],
    servicesIndex: '02 / WHAT I DO', servicesTitle: <>From plan to<br /><em>execution.</em></>, services: [['Performance marketing', 'Campaigns, paid media, tags, pixels and metric-driven optimization.'], ['Web & UX/UI', 'Websites, landing pages and prototypes balancing aesthetics, usability and conversion.'], ['Data & strategy', 'Dashboards, reports and processes that turn information into decisions.']],
    projectsIndex: '03 / PROJECTS', projectsTitle: <>Work with<br /><em>purpose.</em></>, projectsIntro: 'A selection of the areas where I turn challenges into digital solutions.', projects: [['Marketing · Performance', 'Digital strategy', 'Data-driven campaigns, with planning, execution and optimization to turn investment into growth.', ['Google Ads', 'Meta Ads', 'Metrics']], ['Web · UX/UI', 'Web & experiences', 'Websites and landing pages connecting visual identity, clear messaging and conversion.', ['HTML', 'CSS', 'JavaScript', 'Figma']], ['Analytics · Dashboards', 'Data that decides', 'Data organization, KPI tracking and reports that make the next steps clearer.', ['Dashboards', 'Google Search', 'Reports']]],
    experienceIndex: '04 / EXPERIENCE', experienceTitle: <>Building<br /><em>in practice.</em></>, experiences: [['2023 — present', 'Agência Bird', 'Marketing Manager', 'Founder and responsible for the operation of a digital marketing agency serving more than 60 clients in 3 countries.'], ['2026', 'Fábrica Criativa', 'Marketing Assistant', 'Paid media management on Meta Ads, Google Ads and TikTok Ads, with dashboards and reports.'], ['2025', 'GMP Company', 'Traffic Manager', 'Simultaneous campaign management for a portfolio of more than 30 clients, with continuous analysis and optimization.'], ['2022 — 2024', 'Selafort', 'IT and Marketing Assistant', 'Support for internal projects, paid media campaigns, social media management and corporate event coverage.']],
    skillsIndex: '05 / SKILLS', contactIndex: '06 / CONTACT', contactTitle: <>Let’s create something<br /><em>relevant?</em></>, location: 'Conselheiro Lafaiete — Brazil', footer: 'IT and Marketing Specialist', vertical: 'TECHNOLOGY + STRATEGY + CREATIVITY'
  }
}

const extraProjects = {
  pt: [
    ['Mobile · React Native', 'Experiências mobile', 'Aplicativos para Android e iOS com interfaces fluidas, componentes reutilizáveis e integração com APIs.', ['React Native', 'JavaScript', 'Figma', 'APIs']],
    ['Fullstack · Soluções completas', 'Do front ao back', 'Produtos digitais completos, conectando interfaces, APIs, bancos de dados, automações e as tecnologias que fazem o projeto avançar.', ['HTML', 'CSS', 'JavaScript', 'Python', 'React', 'NodeJS', '.NET', 'C#', 'GIT']]
  ],
  en: [
    ['Mobile · React Native', 'Mobile experiences', 'Android and iOS applications with fluid interfaces, reusable components and API integrations.', ['React Native', 'JavaScript', 'Figma', 'APIs']],
    ['Fullstack · Complete solutions', 'From front to back', 'Complete digital products connecting interfaces, APIs, databases, automations and the technologies that move a project forward.', ['HTML', 'CSS', 'JavaScript', 'Python', 'React', 'NodeJS', '.NET', 'C#', 'GIT']]
  ]
}

function App() {
  const baseUrl = import.meta.env.BASE_URL
  const [dark, setDark] = useState(true)
  const [language, setLanguage] = useState<Language>('pt')
  const [isScrolled, setIsScrolled] = useState(false)
  const [projectCenter, setProjectCenter] = useState(0)
  const [projectDirection, setProjectDirection] = useState(1)
  const experienceTimeline = language === 'pt'
    ? [['2016', '', 'Estudante de programação', 'Iniciei minha trajetória estudando programação e construindo a base técnica para criar soluções digitais.'], ['2019', '', 'Marketing e design', 'Entrei no marketing como gestor de marketing e designer, conectando estratégia, comunicação e criação.'], ['2022', '', 'Tecnologia para negócios', 'Ampliei minha experiência em TI atuando com sistemas ERP e CRM e suas rotinas de negócio.'], ['2023 — atual', '', 'Agência Bird', 'Atualmente, conduzo minha agência especializada em tráfego, sites e atendimento.']]
    : [['2016', '', 'Programming student', 'I started my journey studying programming and building the technical foundation to create digital solutions.'], ['2019', '', 'Marketing and design', 'I entered marketing as a marketing manager and designer, connecting strategy, communication and creative work.'], ['2022', '', 'Technology for business', 'I expanded my IT experience working with ERP and CRM systems and business operations.'], ['2023 — present', '', 'Agência Bird', 'Today, I lead my agency specializing in paid traffic, websites and customer service.']]
  const t = { ...content[language], subtitle: language === 'pt' ? 'DESENVOLVIMENTO · MARKETING · GESTÃO' : content[language].subtitle, experiences: experienceTimeline }
  const projects = [...t.projects, ...extraProjects[language]]
  const visibleProjects = [-1, 0, 1].map((offset) => {
    const index = (projectCenter + offset + projects.length) % projects.length
    return { project: projects[index], index, position: offset }
  })
  const moveProjects = (direction: number) => {
    setProjectDirection(direction)
    setProjectCenter((current) => (current + direction + projects.length) % projects.length)
  }
  useEffect(() => {
    setProjectCenter(0)
  }, [language])
  useEffect(() => {
    const carouselTimer = window.setInterval(() => moveProjects(1), 5000)
    return () => window.clearInterval(carouselTimer)
  }, [])
  useEffect(() => {
    const sideCards = Array.from(document.querySelectorAll<HTMLElement>('#projetos .project-card:not(.is-center)'))
    const cleanups = sideCards.map((card, index) => {
      const direction = index === 0 ? -1 : 1
      const title = card.querySelector('h3')?.textContent ?? 'project'
      const activate = () => moveProjects(direction)
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          activate()
        }
      }
      card.setAttribute('role', 'button')
      card.setAttribute('tabindex', '0')
      card.setAttribute('aria-label', `Open ${title}`)
      card.addEventListener('click', activate)
      card.addEventListener('keydown', onKeyDown)
      return () => {
        card.removeEventListener('click', activate)
        card.removeEventListener('keydown', onKeyDown)
      }
    })
    return () => cleanups.forEach((cleanup) => cleanup())
  }, [projectCenter])
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    const footer = document.querySelector('footer')
    if (!footer || footer.querySelector('.cookie-policy-trigger')) return
    const trigger = document.createElement('button')
    trigger.className = 'cookie-policy-trigger'
    trigger.type = 'button'
    trigger.textContent = 'Política de cookies'
    const dialog = document.createElement('dialog')
    dialog.className = 'cookie-policy-dialog'
    dialog.innerHTML = '<div><p class="section-index">PRIVACIDADE</p><h2>Política de cookies</h2><p>Este site não utiliza cookies não essenciais, publicidade personalizada ou ferramentas de rastreamento. Cookies estritamente necessários podem ser utilizados pelo navegador ou pela infraestrutura de hospedagem para garantir o funcionamento básico da página.</p><p>Não há cadastro, formulário ou coleta intencional de dados pessoais nesta página. Para dúvidas sobre privacidade, entre em contato pelo e-mail informado no rodapé.</p><button type="button" class="cookie-policy-close">Fechar</button></div>'
    const close = () => dialog.close()
    trigger.addEventListener('click', () => dialog.showModal())
    dialog.querySelector('.cookie-policy-close')?.addEventListener('click', close)
    footer.append(trigger)
    document.body.append(dialog)
    return () => {
      trigger.removeEventListener('click', () => dialog.showModal())
      dialog.remove()
      trigger.remove()
    }
  }, [])
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.14 })
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])
  return <div className={dark ? 'app dark' : 'app light'} style={{ '--logo-url': `url(${baseUrl}ativo-3.png)` } as React.CSSProperties}>
    <div className="ambient-wave" aria-hidden="true"><svg viewBox="0 0 1600 900" preserveAspectRatio="none">
      <path d="M-100 190 C 210 40, 420 330, 760 170 S 1270 40, 1710 220" />
      <path d="M-100 285 C 220 105, 440 430, 780 265 S 1290 120, 1710 320" />
      <path d="M-100 390 C 240 210, 470 540, 820 350 S 1300 205, 1710 420" />
      <path d="M-100 500 C 200 320, 430 650, 760 465 S 1280 300, 1710 510" />
      <path d="M-100 610 C 240 420, 420 820, 760 585 S 1280 310, 1710 500" />
      <path d="M-100 720 C 260 520, 460 900, 800 670 S 1280 430, 1710 600" />
      <path d="M-100 825 C 220 650, 470 980, 820 770 S 1300 540, 1710 720" />
      <path d="M-100 930 C 250 760, 500 1080, 850 870 S 1320 650, 1710 830" />
    </svg></div>
    <header className={`topbar${isScrolled ? ' scrolled' : ''}`}><a className="logo" href="#top">JR<span>.</span></a><nav aria-label="Main navigation">{t.nav.map((item, index) => <a href={['#sobre', '#atuacao', '#projetos', '#contato'][index]} key={item}>{item}</a>)}</nav><div className="header-actions"><div className="language-switcher" aria-label="Language selector"><button className={language === 'pt' ? 'active' : ''} onClick={() => setLanguage('pt')}>PT</button><button className={language === 'en' ? 'active' : ''} onClick={() => setLanguage('en')}>EN</button></div><button className="theme-button" onClick={() => setDark(!dark)} aria-label="Toggle theme">{dark ? '☼' : '☾'}</button></div></header>
    <main id="top">
      <section className="hero section-grid"><div className="hero-copy"><p className="eyebrow">{t.greeting}</p><h1>Júlio<br /><em>Rhowmert</em></h1><p className="hero-subtitle">{t.subtitle}</p><p className="hero-intro">{t.intro}</p><div className="actions"><a className="button primary" href="#projetos">{t.work} <span>↗</span></a><a className="text-link" href="#contato">{t.talk}</a></div></div><div className="hero-visual"><div className="portrait-frame"><img src={`${baseUrl}avatar.jpeg`} alt="Júlio Rhowmert" /></div><span className="orbit orbit-one" /><span className="orbit orbit-two" /><p className="vertical-note">{t.vertical}</p></div></section>
      <section id="sobre" className="about section-grid reveal"><div><p className="section-index">{t.aboutIndex}</p><h2>{t.aboutTitle}</h2></div><div className="about-copy"><p className="lead">{t.aboutLead}</p><p>{t.aboutText}</p><div className="stats"><div><strong>60+</strong><span>{t.stats[0]}</span></div><div><strong>3</strong><span>{t.stats[1]}</span></div><div><strong>5+</strong><span>{t.stats[2]}</span></div></div></div></section>
      <section id="atuacao" className="services reveal"><div className="section-heading"><p className="section-index">{t.servicesIndex}</p><h2>{t.servicesTitle}</h2></div><div className="service-list">{t.services.map((service, index) => <article key={service[0]}><span>0{index + 1}</span><h3>{service[0]}</h3><p>{service[1]}</p></article>)}</div></section>
      <section id="projetos" className="projects reveal"><div className="section-heading project-heading"><div><p className="section-index">{t.projectsIndex}</p><h2>{t.projectsTitle}</h2></div><div className="project-heading-side"><p>{t.projectsIntro}</p></div></div><div className="project-carousel"><button className="carousel-arrow carousel-arrow-left" type="button" onClick={() => moveProjects(-1)} aria-label="Previous project">&lt;</button><div className="project-viewport"><div key={projectCenter} className={`project-grid direction-${projectDirection > 0 ? 'right' : 'left'}`}>{visibleProjects.map(({ project, index, position }) => { const [category, title, text, tags] = project as [string, string, string, string[]]; return <article className={`project-card${position === 0 ? ' is-center' : ''}`} key={`${title}-${index}`}><div className="card-top"><span>0{index + 1}</span><span>↗</span></div><p className="project-category">{category}</p><h3>{title}</h3><p>{text}</p><div className="tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</div></article> })}</div></div><button className="carousel-arrow carousel-arrow-right" type="button" onClick={() => moveProjects(1)} aria-label="Next project">&gt;</button></div></section>
      <section className="experience section-grid reveal"><div><p className="section-index">{t.experienceIndex}</p><h2>{t.experienceTitle}</h2></div><div className="timeline">{t.experiences.map((item, index) => <article key={`${item[0]}-${index}`}><div className="timeline-meta"><span>{item[0]}</span><span>{item[1]}</span></div><h3>{item[2]}</h3><p>{item[3]}</p></article>)}</div></section>
      <section className="skills reveal"><p className="section-index">{t.skillsIndex}</p><div className="skill-cloud">{skills.map(skill => <span key={skill}>{skill}</span>)}</div></section>
      <section id="contato" className="contact reveal"><p className="section-index">{t.contactIndex}</p><h2>{t.contactTitle}</h2><a className="email" href="mailto:rhowmertjulio97@gmail.com">rhowmertjulio97@gmail.com <span>↗</span></a><div className="contact-footer"><span>{t.location}</span><div><a href="https://www.linkedin.com/in/juliocrrodrigues/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://www.instagram.com/ojuliorhowmert/" target="_blank" rel="noreferrer">Instagram</a><a href="https://wa.me/5531999825097" target="_blank" rel="noreferrer">WhatsApp</a></div></div></section>
    </main><footer><span>© 2026 Júlio Rhowmert</span><span>{' '}{t.footer}</span></footer>
  </div>
}
export default App
