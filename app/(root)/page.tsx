const interests = [
  "Embedded systems",
  "Digital electronics",
  "VLSI + semiconductor design",
  "PCB design",
  "Signal processing",
  "IoT + hardware prototyping",
];

const projects = [
  {
    id: "01",
    type: "Embedded systems",
    title: "Project placeholder",
    problem: "Add the problem this build was meant to solve.",
    approach: "Describe the circuit, firmware, or experiment here.",
    stack: "MCU / C / sensors",
    outcome: "Document the measurable result when it is ready.",
  },
  {
    id: "02",
    type: "Digital logic",
    title: "Project placeholder",
    problem: "Add the system constraint or design question.",
    approach: "Explain the architecture and the trade-offs.",
    stack: "FPGA / HDL / testbench",
    outcome: "Add the verified outcome or learning.",
  },
  {
    id: "03",
    type: "Communication",
    title: "Project placeholder",
    problem: "Add the signal, network, or interface problem.",
    approach: "Outline the analysis, prototype, and iteration.",
    stack: "RF / DSP / instruments",
    outcome: "Add the technical outcome when available.",
  },
];

const skillGroups = [
  ["Hardware design", "Digital logic", "Analog fundamentals", "PCB layout"],
  ["Embedded development", "C / C++", "Microcontrollers", "RTOS concepts"],
  ["Programming", "Python", "TypeScript", "Data + automation"],
  ["ECE practice", "Signals + systems", "Communication", "VLSI foundations"],
  ["Engineering tools", "KiCad / CAD", "Git", "Oscilloscope + lab tools"],
];

function SignalDiagram() {
  return (
    <svg className="signal-diagram" viewBox="0 0 620 420" role="img" aria-label="Semiconductor die connected to a constellation and waveform">
      <defs>
        <pattern id="micro-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="currentColor" strokeOpacity=".22" strokeWidth=".6" />
        </pattern>
      </defs>
      <rect width="620" height="420" fill="url(#micro-grid)" />
      <path className="trace trace-one" d="M28 298H145V220H208V118H300V72H420V155H574" />
      <path className="trace trace-two" d="M52 340H125V286H176V306H266V262H340V328H454V268H590" />
      <path className="trace trace-three" d="M300 72V22M420 155V198H524V248" />
      <rect x="208" y="118" width="212" height="158" rx="2" className="die" />
      <rect x="228" y="138" width="172" height="118" className="die-core" />
      <path d="M252 164h122M252 190h88M252 216h128" className="die-line" />
      <circle cx="145" cy="220" r="5" className="node" /><circle cx="300" cy="72" r="6" className="star" />
      <circle cx="574" cy="155" r="5" className="node" /><circle cx="524" cy="248" r="5" className="star" />
      <text x="220" y="106" className="diagram-label">DIE / 04</text>
      <text x="432" y="146" className="diagram-label">CLK_OUT</text>
      <text x="35" y="377" className="diagram-label">SIGNAL PATH / 01</text>
      <path d="M454 64c18-18 42-18 60 0s42 18 60 0" className="wave" />
    </svg>
  );
}

function CircuitMark() {
  return (
    <svg className="circuit-mark" viewBox="0 0 480 220" aria-hidden="true">
      <path d="M0 126h72l18-28h78l16 36h76l18-74h92l20 42h108" />
      <path d="M20 176h120l14-24h88l20 12h78l18-60h102" />
      <circle cx="72" cy="126" r="5" /><circle cx="164" cy="98" r="5" /><circle cx="260" cy="134" r="5" /><circle cx="352" cy="60" r="5" /><circle cx="460" cy="102" r="5" />
      <path d="M110 62c42-44 84-44 126 0s84 44 126 0 84-44 126 0" className="orbit" />
    </svg>
  );
}

function PaintedStar() {
  return (
    <svg className="painted-star" viewBox="0 0 180 180" role="img" aria-label="Hand-painted swirling star asset">
      <path d="M90 8c13 32 34 48 72 38-27 21-29 46-2 71-34-8-56 1-70 47-7-37-28-52-67-48 27-22 25-47-5-70 39 9 59-7 72-38Z" />
      <path d="M90 35c-5 28 8 43 34 45-25 8-35 23-33 54-13-26-28-34-54-29 19-15 20-34 4-51 24 7 39 1 49-19Z" className="painted-star-core" />
      <circle cx="90" cy="88" r="9" />
    </svg>
  );
}

export default function Page() {
  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Go to top">NJ<span>/ ECE</span></a>
        <nav className="topnav" aria-label="Primary navigation">
          <a href="#about">About</a><a href="#work">Work</a><a href="#logbook">Logbook</a>
        </nav>
        <a className="header-link" href="#contact">Establish a connection <span>↗</span></a>
      </header>

      <main id="top">
        <section className="hero section-grid" aria-labelledby="hero-title">
          <div className="sky-art" aria-hidden="true">
            <div className="moon"></div><div className="star-field">{Array.from({length: 18}, (_, i) => <i key={i} style={{ top: `${8 + i * 4.3}%`, left: `${46 + i * 2.3}%`, animationDelay: `${i * -0.2}s` }} />)}</div>
            <div className="swirl swirl-a"></div><div className="swirl swirl-b"></div><div className="swirl swirl-c"></div>
          </div>
          <div className="hero-meta mono"><span>FIELD NOTE / 001</span><span>13° 04′ N — 80° 16′ E</span></div>
          <div className="hero-copy">
            <p className="eyebrow">Electronics &amp; Communication Engineer</p>
            <p className="hero-name">Nrith Jana</p>
            <h1 id="hero-title">Engineering<br /><em>the invisible.</em></h1>
            <p className="hero-intro">I explore the intersection of electronics, embedded intelligence, and hardware innovation — turning abstract signals into tangible systems.</p>
            <div className="hero-actions"><a className="button button-solid" href="#work">Explore my work <span>↓</span></a><a className="text-link" href="#about">About me <span>↗</span></a></div>
          </div>
          <div className="hero-schematic"><PaintedStar /><CircuitMark /><span className="schematic-note mono">SIGNAL / CONSTELLATION<br />TRANSLATION IN PROGRESS</span></div>
          <div className="hero-foot mono"><span>01 — 06</span><span className="pulse-line"></span><span>SCROLL TO EXPLORE</span></div>
        </section>

        <section id="about" className="about section-grid section-pad">
          <div className="section-kicker mono">02 / THE ENGINEER BEHIND THE CIRCUITS</div>
          <div className="about-copy">
            <p className="eyebrow">A curious builder &amp; problem-solver</p>
            <h2>Making room<br />for <em>questions.</em></h2>
            <p className="lead">I like the part before the answer — the sketch on a lab notebook, the noisy waveform, the moment a system starts to reveal its pattern.</p>
            <p className="body-copy">This is where I am building my practice: close to the hardware, attentive to the signal, and always looking for the clearest way to move from an idea to a working system.</p>
            <div className="rule-label mono">ENGINEERING PHILOSOPHY / 02</div>
          </div>
          <div className="about-art"><SignalDiagram /><span className="annotation mono">FIG. A — DIE / CONSTELLATION STUDY</span><span className="annotation annotation-right mono">V<sub>DD</sub> 3.3V<br />T<sub>CLK</sub> 10ns</span></div>
          <div className="interest-block"><p className="eyebrow">My engineering interests</p><div className="interest-list">{interests.map((item, i) => <span key={item}><b>0{i+1}</b>{item}</span>)}</div></div>
        </section>

        <section id="work" className="work section-pad">
          <div className="section-heading"><div><div className="section-kicker mono">03 / CONSTELLATIONS OF IDEAS</div><h2>Selected <em>work.</em></h2></div><p className="section-aside">Detailed studies in hardware, logic, and the systems that connect them.</p></div>
          <div className="project-list">{projects.map((project) => <article className="project" key={project.id}><div className="project-index mono">{project.id}</div><div className="project-diagram"><div className="chip"><span></span><span></span><span></span><span></span></div><div className="chip-trace"></div><div className="project-star">✦</div></div><div className="project-content"><p className="eyebrow">{project.type}</p><h3>{project.title}</h3><div className="project-fields"><div><span className="field-label mono">Problem</span><p>{project.problem}</p></div><div><span className="field-label mono">Approach</span><p>{project.approach}</p></div></div><div className="project-footer mono"><span>{project.stack}</span><span>{project.outcome}</span></div></div><div className="project-links"><a href="#" aria-label={`GitHub for ${project.title}`}>GitHub ↗</a><a href="#" aria-label={`Documentation for ${project.title}`}>Docs ↗</a></div></article>)}</div>
        </section>

        <section className="skills section-grid section-pad">
          <div className="section-kicker mono">04 / THE INSTRUMENT PANEL</div><div className="skills-intro"><p className="eyebrow">Tools for the unknown</p><h2>A working<br /><em>vocabulary.</em></h2></div>
          <div className="skills-panel">{skillGroups.map((group, i) => <div className="skill-group" key={group[0]}><span className="group-index mono">0{i+1}</span><div>{group.map((skill) => <span key={skill}>{skill}</span>)}</div></div>)}</div>
          <div className="instrument-readout mono"><span>SYS.READY</span><span className="readout-wave">∿ ∿ ∿</span><span>NO ARTIFICIAL LIMITS</span></div>
        </section>

        <section id="logbook" className="logbook section-pad">
          <div className="section-heading"><div><div className="section-kicker mono">05 / ENGINEERING LOGBOOK</div><h2>Notes from<br /><em>the field.</em></h2></div><p className="section-aside">A factual record of the places, people, and questions shaping the work.</p></div>
          <div className="timeline"><div className="timeline-line"></div>{["Education / Electronics & Communication Engineering", "Workshop / Embedded systems + prototyping", "Now / Building, learning, documenting"].map((item, i) => <div className="timeline-entry" key={item}><div className="timeline-node">{String(i+1).padStart(2,"0")}</div><div><span className="mono entry-date">{i === 0 ? "01 — CURRENT STUDY" : i === 1 ? "02 — FIELD NOTE" : "03 — OPEN CIRCUIT"}</span><h3>{item}</h3><p>Details to be added from the engineering logbook.</p></div></div>)}</div>
        </section>

        <section id="contact" className="contact section-grid section-pad"><div className="contact-art"><div className="contact-orbit orbit-one"></div><div className="contact-orbit orbit-two"></div><div className="contact-node node-a"></div><div className="contact-node node-b"></div><span className="contact-coord mono">CONNECTION / OPEN</span></div><div className="contact-copy"><div className="section-kicker mono">06 / ESTABLISH A CONNECTION</div><h2>Every great idea<br />begins with <em>a signal.</em></h2><p>Have a circuit to explore, a system to prototype, or just a good question? I&apos;d like to hear it.</p><a className="button button-solid" href="mailto:hello@example.com">Send a signal <span>↗</span></a><div className="contact-links mono"><a href="mailto:hello@example.com">Email</a><a href="#">LinkedIn</a><a href="#">GitHub</a><a href="#">Résumé</a></div></div></section>
      </main>

      <footer className="footer section-pad"><div className="footer-top"><a className="brand" href="#top">NJ<span>/ ECE</span></a><span className="mono">BUILT WITH CURIOSITY / 2026</span></div><div className="footer-bottom"><span>Electronics &amp; Communication Engineer</span><span>Fan-made GTA VI-style portfolio. Not affiliated with Rockstar Games.</span></div></footer>
    </div>
  );
}
