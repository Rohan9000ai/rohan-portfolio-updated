import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowUpRight, Github, Mail, Menu, X, Code2, ExternalLink, ChevronRight } from 'lucide-react';
import './style.css';

const projects = [
  {
    number: '01', title: 'Gym Workout Planner', category: 'DESKTOP APPLICATION',
    summary: 'A desktop tool for planning workouts and keeping exercise routines organised.',
    description: 'A Python desktop application built to help users plan and manage workout routines. The project uses a graphical interface and a local database to organise application data.',
    stack: ['Python', 'Tkinter', 'SQLite3'],
    github: 'https://github.com/Rohan9000ai/Workout-Planner-Project-OSSD', live: '',
    visual: 'gym', visualLabel: 'WORKOUT / DASHBOARD'
  },
  {
    number: '02', title: 'Shoes E-commerce Website', category: 'E-COMMERCE',
    summary: 'An online shopping experience focused on presenting footwear and browsing products.',
    description: 'A shoes e-commerce website concept. Add your final project screenshots, implemented features, technology stack and repository link here.',
    stack: ['Add technologies'], github: '', live: '', visual: 'shoes', visualLabel: 'FOOTWEAR / COLLECTION'
  },
  {
    number: '03', title: 'Advanced Clothing POS System', category: 'POINT OF SALE',
    summary: 'A point-of-sale project designed around clothing-store sales and operations.',
    description: 'An advanced clothing point-of-sale system. Add details about the sales workflow, inventory features, reports and database implementation once confirmed.',
    stack: ['Add technologies'], github: '', live: '', visual: 'pos', visualLabel: 'RETAIL / POS SYSTEM'
  },
  {
    number: '04', title: 'Image Encryption Website', category: 'WEB APPLICATION',
    summary: 'A web project exploring image protection through encryption.',
    description: 'A website project focused on image encryption. Add the encryption method, supported image formats, and implementation details here.',
    stack: ['Add technologies'], github: '', live: '', visual: 'security', visualLabel: 'IMAGE / ENCRYPTION'
  },
  {
    number: '05', title: 'Grocery Application', category: 'APPLICATION',
    summary: 'A grocery-focused application concept for a convenient shopping workflow.',
    description: 'A grocery application project. Add the platform, main user flows, features and technology stack here.',
    stack: ['Add technologies'], github: '', live: '', visual: 'grocery', visualLabel: 'GROCERY / SHOPPING'
  }
];

const skills = [
  { group: 'PROGRAMMING', items: ['Python', 'C++', 'Java', 'PHP', 'Dart'] },
  { group: 'FRAMEWORKS & LIBRARIES', items: ['Tkinter', 'Flutter', 'NumPy', 'Pandas'] },
  { group: 'DATABASES', items: ['SQL', 'SQLite3', 'MySQL', 'Database Design'] },
  { group: 'TOOLS & FOUNDATIONS', items: ['Git', 'GitHub', 'OOP', 'Data Structures', 'Problem-Solving'] },
];

function ProjectVisual({ type, label }) {
  return <div className={`project-visual visual-${type}`} aria-label={`${label} preview illustration`}>
    <div className="visual-top"><span className="window-dots">•••</span><span>{label}</span><span>↗</span></div>
    {type === 'gym' && <div className="gym-ui"><div className="mini-sidebar"><i/><i/><i/><i/></div><div className="gym-main"><small>OVERVIEW</small><div className="metric-row"><b>24.8K</b><b>12.6K</b><b>8.3K</b></div><div className="chart"><span/><span/><span/><span/><span/><span/><span/></div></div></div>}
    {type === 'shoes' && <div className="shoe-art"><div className="shoe-shape"><span/></div><div className="shoe-copy"><small>NEW / SEASON</small><strong>Move<br/>in style.</strong><i>EXPLORE COLLECTION ↗</i></div></div>}
    {type === 'pos' && <div className="pos-ui"><div className="pos-head">SALES OVERVIEW <b>•••</b></div><div className="pos-stats"><span><small>TODAY'S SALES</small><strong>Rs. 48,250</strong></span><span><small>ORDERS</small><strong>128</strong></span></div><div className="pos-lines"><i/><i/><i/></div></div>}
    {type === 'security' && <div className="security-art"><div className="lock">⌑</div><strong>IMAGE<br/>SECURED</strong><small>ENCRYPTION STATUS <em>● ACTIVE</em></small></div>}
    {type === 'grocery' && <div className="grocery-art"><div className="produce p1">✳</div><div className="produce p2">◉</div><div className="produce p3">✿</div><div className="grocery-copy"><small>FRESH / DAILY</small><strong>Good food.<br/>Good mood.</strong><i>SHOP NOW ↗</i></div></div>}
    <span className="visual-index">{type === 'gym' ? '01 / 05' : type === 'shoes' ? '02 / 05' : type === 'pos' ? '03 / 05' : type === 'security' ? '04 / 05' : '05 / 05'}</span>
  </div>;
}

function App() {
  const [selected, setSelected] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [heroProgress, setHeroProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const stage = document.querySelector('.hero-stage');
      if (stage) {
        const distance = Math.max(1, stage.offsetHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, (window.scrollY - stage.offsetTop) / distance));
        setHeroProgress(progress);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, []);
  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [selected]);
  const closeMenu = () => setMenuOpen(false);
  return <>
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <a className="brand" href="#home" onClick={closeMenu}>R<span>.</span></a>
      <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'}>
        <a href="#work" onClick={closeMenu}>Work</a><a href="#about" onClick={closeMenu}>About</a><a href="#skills" onClick={closeMenu}>Skills</a><a href="#contact" onClick={closeMenu}>Contact</a>
      </nav>
      <a className="resume-link" href="mailto:rohanuddin066@gmail.com?subject=Resume%20request">Resume <ArrowUpRight size={15}/></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section className="hero-stage" id="home" style={{ '--hero-progress': heroProgress }}>
        <div className="hero-sticky">
          <div className="hero-inner wrap">
            <div className="hero-copy" aria-hidden={heroProgress < 0.12} style={{ pointerEvents: heroProgress < 0.12 ? 'none' : 'auto' }}>
              <div className="availability"><span/> AVAILABLE FOR WORK</div>
              <h1>Rohan<br/>Ud Din<span className="mint">.</span></h1>
              <p className="eyebrow">PYTHON DEVELOPER <span> / </span> SOFTWARE ENGINEERING STUDENT</p>
              <p className="hero-description">I build thoughtful digital experiences, useful applications, and clean solutions to real-world problems.</p>
              <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <ArrowDown size={16}/></a><a className="button button-ghost" href="#contact">Get in touch <ArrowUpRight size={16}/></a></div>
              <div className="hero-foot mono"><span>LAHORE, PAKISTAN</span></div>
            </div>
            <div className="portrait-wrap">
              <div className="portrait-frame">
                <div className="portrait-placeholder">
                  <img className="portrait-photo" src="/rohan-portrait.png" alt="Rohan Ud Din" />
                </div>
                <span className="corner corner-tl"/><span className="corner corner-br"/>
              </div>
              <div className="portrait-meta mono"><span> </span><span></span></div>
              <span className="plus plus-one"></span><span className="plus plus-two"></span>
            </div>
            <div className="scroll-cue mono">SCROLL TO EXPLORE <span>↓</span></div>
          </div>
        </div>
      </section>

      <section className="section wrap" id="work">
        <div className="section-heading"><div><p className="section-kicker mono"><span/>SELECTED WORK</p><h2>Projects<span className="mint">.</span></h2><p className="section-intro">A selection of applications and digital experiences I have worked on.</p></div><span className="project-count mono">[ 05 PROJECTS ]</span></div>
        <div className="project-grid">{projects.map(project => <button className="project-card" key={project.number} onClick={() => setSelected(project)}>
          <div className="project-image-wrap"><span className="project-number mono">{project.number}</span><ProjectVisual type={project.visual} label={project.visualLabel}/><span className="card-open"><ArrowUpRight size={19}/></span></div>
          <div className="project-info"><p className="project-category mono">{project.category}</p><h3>{project.title}</h3><p className="project-summary">{project.summary}</p><div className="tag-row">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div></div>
        </button>)}</div>
        <p className="work-note">Select a project to view its overview, technologies, and available links.</p>
      </section>

      <section className="section about-section wrap" id="about">
        <div className="about-copy"><p className="section-kicker mono"><span/>ABOUT</p><h2>Curious mind.<br/>Building with code<span className="mint">.</span></h2><p>I’m Rohan, a BS Information Technology student at the University of Management & Technology, Lahore. I enjoy turning ideas into practical software and learning how technology can solve everyday problems.</p><p>My experience includes building a Python desktop application with Tkinter and SQLite, along with academic and personal projects across web and application development.</p><a className="text-link" href="mailto:rohanuddin066@gmail.com">Let’s connect <ArrowUpRight size={16}/></a></div>
        <div className="resume-card"><div className="resume-card-top"><span className="mono">PROFILE / 2026</span><Code2 size={20}/></div><h3>Rohan Ud Din</h3><p className="resume-role">Python Developer · IT Student</p><div className="resume-divider"/><p className="resume-label mono">EDUCATION</p><strong>BS Information Technology</strong><p className="resume-detail">University of Management & Technology</p><div className="resume-facts"><div><span>SEMESTER</span><strong>05</strong></div><div><span>CGPA</span><strong>3.50 / 4.00</strong></div><div><span>GRADUATION</span><strong>2028</strong></div></div><div className="resume-divider"/><p className="resume-label mono">CURRENT FOCUS</p><div className="tag-row"><span>Python Development</span><span>AI / ML Learning</span><span>Application Development</span></div></div>
      </section>

      <section className="section skills-section wrap" id="skills">
        <div className="section-heading"><div><p className="section-kicker mono"><span/> CAPABILITIES</p><h2>My toolkit<span className="mint">.</span></h2><p className="section-intro">Technologies and foundations I’m building with.</p></div></div>
        <div className="skills-grid">{skills.map((group, i) => <div className="skill-group" key={group.group}><span className="skill-index mono">0{i+1}</span><p className="mono">{group.group}</p><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></div>)}</div>
      </section>

      <section className="section contact-section wrap" id="contact"><div className="contact-top"><div><p className="section-kicker mono"><span/> CONTACT</p><h2>Let’s make<br/>something useful<span className="mint">.</span></h2><p className="section-intro">Have an opportunity, an idea, or a project in mind? I’d be happy to hear about it.</p></div><a className="button button-primary contact-button" href="mailto:rohanuddin066@gmail.com">Start a conversation <ArrowUpRight size={16}/></a></div><div className="contact-bottom"><a href="mailto:rohanuddin066@gmail.com"><Mail size={16}/> rohanuddin066@gmail.com</a><a href="https://github.com/Rohan9000ai" target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ArrowUpRight size={14}/></a><span className="mono">LAHORE, PAKISTAN</span></div></section>
    </main>
    <footer className="footer wrap"><a className="brand" href="#home">R<span>.</span></a><p className="mono">DESIGNED & BUILT BY ROHAN UD DIN · 2026</p><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>

    {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><article className="project-modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)} aria-label="Close project details"><X/></button><div className="modal-visual"><ProjectVisual type={selected.visual} label={selected.visualLabel}/></div><div className="modal-content"><p className="project-category mono">PROJECT {selected.number} / {selected.category}</p><h2>{selected.title}<span className="mint">.</span></h2><p className="modal-description">{selected.description}</p><p className="resume-label mono">TECHNOLOGIES</p><div className="tag-row modal-tags">{selected.stack.map(tag => <span key={tag}>{tag}</span>)}</div><div className="modal-links">{selected.github ? <a href={selected.github} target="_blank" rel="noreferrer"><Github size={16}/> View GitHub repository <ArrowUpRight size={15}/></a> : <span className="link-pending">GitHub link to be added</span>}{selected.live ? <a href={selected.live} target="_blank" rel="noreferrer"><ExternalLink size={16}/> Visit live project <ArrowUpRight size={15}/></a> : <span className="link-pending">Live website link to be added, if available</span>}</div></div></article></div>}
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);
