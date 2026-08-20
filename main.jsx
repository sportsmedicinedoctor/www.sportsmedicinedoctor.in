import { createRoot } from 'react-dom/client'
import './styles.css'

const sections = [
  ['Story', 'The physician. The athlete. The lifelong student of human potential.'],
  ['Philosophy', 'Movement is medicine. Ambition needs a body that can keep up.'],
  ['Work', 'Clinical care, performance strategy and systems built around the person.'],
  ['Team India', 'Serving athletes at the highest level of Indian sport.'],
  ['Ideas', 'Practical thinking on recovery, performance and healthier lives.'],
  ['Media', 'Conversations that make evidence more useful beyond the clinic.']
]

function App() {
  return <main>
    <header className="nav"><a className="wordmark" href="#top">DR BHARATH<br/>KUMAR B</a><nav>{['Story','Philosophy','Work','Team India','Ideas','Media','Ziathlon','Connect'].map(x => <a key={x} href={'#'+x.toLowerCase().replace(' ','-')}>{x}</a>)}</nav><a className="menu" href="#connect">Let’s talk ↗</a></header>
    <section id="top" className="hero"><p className="eyebrow">SPORTS MEDICINE DOCTOR · INDIA</p><h1>Live life.<br/><em>Don’t just exist.</em></h1><div className="hero-footer"><p>A portfolio of clinical care, performance, sport and the people behind every return to movement.</p><a href="#story">Explore the work <span>↓</span></a></div></section>
    <section id="story" className="manifesto"><p className="eyebrow">01 / THE STORY</p><h2>Care is not a pause<br/>from life. It is a way<br/>back into it.</h2><p className="lede">Dr. Bharath Kumar B works where medicine meets momentum: helping people move with confidence, from daily life to the world stage.</p></section>
    <section className="photo photo-one"><div><p>AUTHENTIC TEAM INDIA PHOTOGRAPHY</p><span>Replace with licensed image from the personal archive</span></div></section>
    <section className="grid">{sections.map(([title,copy],i)=><article id={title.toLowerCase().replace(' ','-')} key={title}><p>0{i+2}</p><h3>{title}</h3><p>{copy}</p><a href="#connect">Discover <span>↗</span></a></article>)}</section>
    <section id="ziathlon" className="institution"><p className="eyebrow">THE CLINICAL INSTITUTION</p><div><h2>Ziathlon</h2><p>Ziathlon is the clinical operating system: a focused destination for patients, athletes and teams seeking structured sports-medicine care.</p><a className="button light" href="https://ziathlon.com">Visit Ziathlon ↗</a></div></section>
    <section className="education"><p className="eyebrow">EDUCATION & COMMUNITY</p><h2>HealthyFitterYou</h2><p>Evidence-led ideas and a community built to help more people understand their bodies—and act on that knowledge.</p><a href="#connect">Explore HealthyFitterYou ↗</a></section>
    <section id="connect" className="connect"><p className="eyebrow">START A CONVERSATION</p><h2>Your next<br/><em>move</em> matters.</h2><a className="button" href="mailto:hello@sportsmedicinedoctor.in">Connect with Dr. Bharath ↗</a></section>
    <footer><span>© {new Date().getFullYear()} Dr. Bharath Kumar B</span><span>Sports Medicine Doctor</span><span>Built for momentum.</span></footer>
  </main>
}
createRoot(document.getElementById('root')).render(<App />)
