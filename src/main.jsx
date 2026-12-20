import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, BrainCircuit, Database, Terminal, Layers3, ExternalLink, Download, MapPin, Sparkles, GitBranch, BriefcaseBusiness, GraduationCap, Award, Globe2 } from 'lucide-react';
import './style.css';

const links = {
  email: 'mailto:codewithmalgu@gmail.com',
  github: 'https://github.com/MalguPadmini',
  linkedin: 'https://www.linkedin.com/in/malgu-padmini/',
  portfolio: 'https://malgupadmini.github.io/MyPortfolio_Padmini/',
  resume: '/Malgu-Padmini-Resume.pdf',
};
const nav = ['About', 'Skills', 'Projects', 'Experience', 'Education', 'Contact'];
const skills = [
  { title: 'Programming', icon: Code2, items: ['Python', 'Java', 'C', 'JavaScript'] },
  { title: 'Development', icon: Layers3, items: ['HTML', 'CSS', 'React.js', 'Express.js', 'TypeScript'] },
  { title: 'AI & machine learning', icon: BrainCircuit, items: ['LLMs', 'RAG Pipelines', 'Generative AI', 'Prompt Engineering'] },
  { title: 'Data analytics', icon: Database, items: ['Pandas', 'NumPy', 'Matplotlib', 'Regression', 'Classification', 'Statistical Analysis', 'EDA'] },
  { title: 'Tools & platforms', icon: Terminal, items: ['Git', 'GitHub', 'Linux', 'Jupyter Notebook', 'Google Collab', 'Excel', 'Power BI'] },
  { title: 'Ways of working', icon: GitBranch, items: ['Team Leadership', 'Project Coordination', 'Task Delegation', 'Team Collaboration', 'Problem-Solving', 'Communication'] },
];
const projects = [
  { number: '01', name: 'ProjectHub', type: 'FULL-STACK · PROJECT MANAGEMENT', description: 'A unified workspace for managing projects, tasks, teams, progress and analytics — bringing project coordination into one responsive platform.', contribution: 'Built project and task management, team collaboration, progress tracking and analytics dashboards. Implemented a Cloudflare-based backend architecture.', stack: ['Workers', 'Hono', 'D1', 'R2', 'React'], url: 'https://github.com/MalguPadmini/ProjectHub', visual: 'hub' },
  { number: '02', name: 'SignSpeak', type: 'AI · COMPUTER VISION · ONGOING', description: 'An on-device sign-language-to-speech system designed to make everyday communication more accessible, private and independent of cloud connectivity.', contribution: 'Developed real-time gesture recognition using MediaPipe hand landmarks and a dual ResNet18 CNN + LSTM architecture, with text-to-speech output.', stack: ['MediaPipe', 'ResNet18', 'CNN + LSTM', 'TTS', 'On-device AI'], url: 'https://github.com/MalguPadmini/SignSpeak-On-Device-Sign-Language-.git', visual: 'sign' },
  { number: '03', name: 'Food Trends Analysis', type: 'DATA ANALYTICS · INFOSYS PROJECT', description: 'An analysis of food and beverage customer data to understand cuisine preferences, customer behaviour and emerging patterns.', contribution: 'Led a four-member team, coordinated deliverables and used Python, Pandas and exploratory data analysis to identify trends and communicate findings through visualizations.', stack: ['Python', 'Pandas', 'EDA', 'Data Visualization'], url: 'https://github.com/MalguPadmini/Food-Trends-Analysis-Social-Media-Dashboard', visual: 'data' },
];
const experiences = [
  { date: 'SEP 2026 — PRESENT', role: 'Open Source Contributor · AI Agent Track', org: 'GirlScript Summer of Code 2026', text: 'Selected to contribute to open-source AI projects. Working with real-world codebases, collaborating with developers and developing practical AI-agent features.' },
  { date: 'MAR 2026', role: 'Data Analyst Intern', org: 'Infosys Springboard', text: 'Led a team of four, distributed responsibilities and monitored progress. Analysed F&B customer data using Python, Pandas and EDA to identify cuisine trends and customer behaviour patterns.' },
  { date: 'FEB 2026', role: 'Full Stack Developer Intern', org: 'IIT Ropar · Vicharanashala initiative', text: 'Developed and maintained full-stack web applications, collaborating with a mentor to build scalable, user-friendly solutions and gain hands-on experience with modern development tools and frameworks.' },
];
const certs = ['Power BI — Infosys Springboard (2025)', 'Big Data — Infosys Springboard (2025)', 'Generative AI — GUVI (2024)', 'Cloud Technologies — Infosys Springboard (2025)'];
const reveal = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: .65, ease: [.22, 1, .36, 1] } } };
function SectionHead({ eyebrow, title, note }) { return <div className="section-head"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>{note && <p>{note}</p>}</div> }
function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('Home');
  const closeMenu = () => setMenuOpen(false);
  return <div className="site-shell">
    <header className="topbar"><a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">mp.</span><span>Malgu Padmini</span></a>
      <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>{nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => {setActive(item);closeMenu();}}>{item}</a>)}</nav>
      <a className="nav-cta" href={links.email}>Let's talk <ArrowUpRight size={15}/></a>
      <button className="mobile-menu" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section id="home" className="hero section-wrap">
        <div className="hero-copy">
          <motion.div initial="hidden" animate="show" variants={reveal} className="availability"><span className="pulse-dot"/> OPEN TO INTERESTING OPPORTUNITIES <span className="availability-line"/></motion.div>
          <motion.p initial="hidden" animate="show" variants={reveal} transition={{delay:.08}} className="hero-kicker">HELLO, I'M MALGU PADMINI</motion.p>
          <motion.h1 initial="hidden" animate="show" variants={reveal} transition={{delay:.14}}>Building thoughtful<br/><em>digital experiences.</em></motion.h1>
          <motion.p initial="hidden" animate="show" variants={reveal} transition={{delay:.22}} className="hero-description">Computer Science student exploring the intersection of <strong>full-stack development, applied AI and data.</strong> I enjoy turning complex ideas into useful, human-centred products.</motion.p>
          <motion.div initial="hidden" animate="show" variants={reveal} transition={{delay:.3}} className="hero-actions"><a className="button button-dark" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="button button-light" href={links.resume} download>Download résumé <Download size={16}/></a></motion.div>
          <motion.div initial="hidden" animate="show" variants={reveal} transition={{delay:.38}} className="hero-social"><span>FIND ME ON</span><a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a><a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a href={links.email} aria-label="Email"><Mail size={17}/></a><span className="social-location"><MapPin size={13}/> Hyderabad, India</span></motion.div>
        </div>
        <motion.div className="hero-art" initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{duration:.9,delay:.2}} aria-label="Abstract portfolio artwork representing software, data and AI">
          <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-core"><span className="core-small">IDEAS INTO</span><span className="core-large">IMPACT<span>.</span></span><span className="core-rule"/><span className="core-caption">CODE · CURIOSITY · CRAFT</span></div>
          <div className="art-float float-code"><Code2 size={19}/><span>build()</span></div><div className="art-float float-ai"><BrainCircuit size={19}/><span>think differently</span></div><div className="art-float float-data"><Database size={18}/><span>find the signal</span></div>
          <div className="art-index">01 / 06</div><div className="art-side-note">CURIOUS BY DESIGN — ALWAYS LEARNING</div>
        </motion.div>
        <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>

      <section id="about" className="about section-wrap section-pad"><SectionHead eyebrow="A LITTLE ABOUT ME" title={<>Curiosity is my<br/><em>starting point.</em></>} note="I like understanding how things work — and then building something meaningful with what I learn."/>
        <div className="about-grid"><div className="about-main"><p className="lead">I'm a Computer Science student at <strong>IIIT Kota</strong>, also pursuing a <strong>B.Sc. in Data Science from IIT Madras.</strong> My interests span software engineering, intelligent systems and data-driven problem solving.</p><p>Across internships, academic work and open-source contributions, I've enjoyed taking initiative, collaborating with teams and translating ideas into working solutions. I bring a mix of technical curiosity, ownership and a practical, team-first mindset.</p><p>Right now, I'm especially interested in Generative AI, Agentic Systems and RAG workflows — alongside building reliable full-stack products.</p><a className="text-link" href={links.linkedin} target="_blank" rel="noreferrer">A little more about my journey <ArrowUpRight size={16}/></a></div>
          <div className="about-aside"><div className="aside-card"><span className="aside-number">01</span><Sparkles size={20}/><h3>Build with purpose</h3><p>Useful, thoughtful software over complexity for its own sake.</p></div><div className="aside-card aside-card-dark"><span className="aside-number">02</span><Globe2 size={20}/><h3>Learn in the open</h3><p>Growing through collaboration, experimentation and open source.</p></div></div></div>
      </section>

      <section id="skills" className="skills-section section-pad"><div className="section-wrap"><SectionHead eyebrow="MY TOOLKIT" title={<>Tools for turning<br/><em>ideas into reality.</em></>} note="A growing toolkit across software development, data analytics and applied AI."/><div className="skills-grid">{skills.map((group,i)=>{const Icon=group.icon;return <motion.article key={group.title} className="skill-card" initial="hidden" whileInView="show" viewport={{once:true,amount:.2}} variants={reveal} transition={{delay:i*.06}}><div className="skill-card-top"><span className="skill-icon"><Icon size={19}/></span><span className="skill-index">0{i+1}</span></div><h3>{group.title}</h3><div className="skill-tags">{group.items.map(item=><span key={item}>{item}</span>)}</div></motion.article>})}</div></div></section>

      <section id="projects" className="projects-section section-pad"><div className="section-wrap"><SectionHead eyebrow="SELECTED WORK" title={<>A few things I've<br/><em>put into motion.</em></>} note="Projects that reflect how I think, build and explore — from full-stack platforms to applied AI."/>
        <div className="projects-list">{projects.map((p,i)=><motion.article key={p.name} className={`project-card project-${p.visual}`} initial="hidden" whileInView="show" viewport={{once:true,amount:.12}} variants={reveal}>
          <div className="project-visual"><div className="visual-topline"><span>PROJECT / {p.number}</span><span>{p.type.split(' · ')[0]}</span></div>
            {p.visual==='hub' && <div className="hub-window"><div className="window-bar"><i/><i/><i/><span>projecthub / workspace</span></div><div className="hub-layout"><div className="hub-sidebar"><b>PH.</b><span className="selected"/><span/><span/><span/></div><div className="hub-content"><div className="hub-welcome">Good morning<span>.</span><small>Here's your project overview.</small></div><div className="hub-stats"><i/><i/><i/></div><div className="hub-board"><b>Team progress</b><div/><div/><div/></div></div></div></div>}
            {p.visual==='sign' && <div className="sign-art"><div className="sign-ring ring-a"/><div className="sign-ring ring-b"/><div className="hand-symbol">✳</div><div className="sign-chip chip-one">LANDMARKS</div><div className="sign-chip chip-two">CNN + LSTM</div><div className="sign-chip chip-three">VOICE OUTPUT</div><div className="sign-wave"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div>}
            {p.visual==='data' && <div className="data-art"><div className="data-label">CUSTOMER INSIGHTS <span>F&amp;B / ANALYSIS</span></div><div className="data-chart"><div className="chart-y"><span>100</span><span>75</span><span>50</span><span>25</span></div><div className="chart-bars">{[48,76,58,92,66,83,44].map((v,j)=><i key={j} style={{height:`${v}%`}}/>)}</div></div><div className="data-bottom"><span>EXPLORE THE PATTERNS</span><ArrowUpRight size={16}/></div></div>}
          </div>
          <div className="project-info"><div className="project-heading"><span className="project-number">{p.number}</span><div><span className="eyebrow">{p.type}</span><h3>{p.name}</h3></div><a className="project-arrow" href={p.url} target="_blank" rel="noreferrer" aria-label={`View ${p.name} on GitHub`}><ArrowUpRight size={21}/></a></div><p>{p.description}</p><p className="project-contribution"><strong>What I worked on</strong>{p.contribution}</p><div className="project-footer"><div className="project-tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div><a href={p.url} target="_blank" rel="noreferrer" className="repo-link"><Github size={15}/> View repository <ArrowUpRight size={14}/></a></div></div>
        </motion.article>)}</div>
      </div></section>

      <section id="experience" className="experience-section section-pad"><div className="section-wrap"><SectionHead eyebrow="WHERE I'VE CONTRIBUTED" title={<>Experience that<br/><em>keeps me growing.</em></>} note="Learning by building, contributing and working alongside people who care about the outcome."/><div className="timeline">{experiences.map((e,i)=><motion.article key={e.org} className="timeline-item" initial="hidden" whileInView="show" viewport={{once:true,amount:.3}} variants={reveal}><div className="timeline-marker"><span>{String(i+1).padStart(2,'0')}</span></div><div className="timeline-date">{e.date}</div><div className="timeline-content"><span className="experience-org">{e.org}</span><h3>{e.role}</h3><p>{e.text}</p></div></motion.article>)}</div></div></section>

      <section id="education" className="education-section section-pad"><div className="section-wrap"><SectionHead eyebrow="THE LEARNING NEVER STOPS" title={<>Grounded in learning.<br/><em>Driven by curiosity.</em></>}/><div className="education-grid"><article className="education-card"><div className="edu-icon"><GraduationCap size={21}/></div><span className="eyebrow">2024 — 2028</span><h3>Indian Institute of Information Technology, Kota</h3><p>B.Tech · Computer Science Engineering</p><span className="edu-label">UNDERGRADUATE</span></article><article className="education-card"><div className="edu-icon"><GraduationCap size={21}/></div><span className="eyebrow">2024 — 2028</span><h3>Indian Institute of Technology Madras</h3><p>B.Sc. · Data Science</p><span className="edu-label">UNDERGRADUATE</span></article></div>
        <div className="cert-area"><div className="cert-title"><Award size={20}/><div><h3>Certifications</h3><a className="text-link" href="https://drive.google.com/drive/folders/1Du2kf6_PwrtpQVszMoxrks-92qSguh--" target="_blank" rel="noreferrer">View certificates <ArrowUpRight size={14}/></a></div></div><div className="cert-list">{certs.map((c,i)=><div className="cert-row" key={c}><span>0{i+1}</span><p>{c}</p><ArrowUpRight size={15}/></div>)}<a className="cert-row cert-profile" href="https://learn.microsoft.com/en-us/users/padminimalgu-3019/" target="_blank" rel="noreferrer"><span>05</span><p>Microsoft Learn Profile</p><ArrowUpRight size={15}/></a></div></div>
        <div className="coursework"><span className="eyebrow">RELEVANT COURSEWORK</span><p>Object-Oriented Programming · Databases · Discrete Mathematics · Mathematical &amp; Statistical Foundations · Data Structures &amp; Algorithms · Operating Systems · Computer Networks · Machine Learning · Advanced Data Structures &amp; Algorithms · Big Data Analytics · Business Economics &amp; Finance · Data Analysis through Python Programming</p></div>
      </div></section>

      <section className="beyond-section"><div className="section-wrap beyond-inner"><div><span className="eyebrow">BEYOND THE BUILD</span><h2>Always curious.<br/><em>Always contributing.</em></h2></div><div className="beyond-list"><div><span>01</span><p>Active participant on LeetCode, HackerRank and CodeChef.</p></div><div><span>02</span><p>Open-source contributor with GSSoC'26, AI Agent Track.</p></div><div><span>03</span><p>Member of the NASA Space Settlement Project Team, selected among 5,000+ entries.</p></div></div></div></section>

      <section id="contact" className="contact-section section-pad"><div className="section-wrap contact-inner"><span className="eyebrow">HAVE A PROJECT OR OPPORTUNITY?</span><h2>Let's make<br/><em>something matter.</em></h2><p>I'm always happy to connect, exchange ideas and explore opportunities to build meaningful things together.</p><a href={links.email} className="button button-dark contact-button">Start a conversation <ArrowUpRight size={17}/></a><div className="contact-details"><a href={links.email}><Mail size={16}/> codewithmalgu@gmail.com</a><a href={links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn <ArrowUpRight size={13}/></a><a href={links.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ArrowUpRight size={13}/></a></div></div></section>
    </main>

    <footer className="footer"><div className="footer-top"><a className="brand" href="#home"><span className="brand-mark">mp.</span><span>Malgu Padmini</span></a><span className="footer-note">DESIGNED WITH INTENTION. BUILT WITH CURIOSITY.</span><a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={14}/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Malgu Padmini. All rights reserved.</span><div><a href={links.github} target="_blank" rel="noreferrer">GitHub</a><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={links.email}>Email</a></div></div></footer>
  </div>
}

createRoot(document.getElementById('root')).render(<App/>);
