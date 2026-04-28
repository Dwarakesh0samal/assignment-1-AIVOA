import React, { useState, useEffect, useRef } from "react";

const Hero = ({ onLaunch }) => {
  const [activeTab, setActiveTab] = useState("strategy");
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);
  const [count3, setCount3] = useState(0);
  const canvasRef = useRef(null);

  // Particle animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.5 + 0.1,
    }));

    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(99, 102, 241, ${p.alpha})`;
        ctx.fill();
      });

      // Draw connection lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.12 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', setCanvasSize);
    };
  }, []);

  // Counter animation
  useEffect(() => {
    const animate = (setter, target, duration) => {
      let start = 0;
      const step = target / (duration / 16);
      const interval = setInterval(() => {
        start += step;
        if (start >= target) { setter(target); clearInterval(interval); }
        else setter(Math.floor(start));
      }, 16);
    };
    setTimeout(() => {
      animate(setCount1, 2400, 1500);
      animate(setCount2, 96, 1200);
      animate(setCount3, 58, 1000);
    }, 400);
  }, []);

  const tabs = {
    strategy: {
      label: "Strategy",
      heading: "Clinical Strategy Intelligence",
      desc: "Map interaction trends, HCP sentiment, and prescription patterns into a unified AI-powered intelligence layer.",
      items: ["Therapeutic area heat maps", "HCP segmentation engine", "AI-driven follow-up queues"],
    },
    execution: {
      label: "Execution",
      heading: "Field Execution Sync",
      desc: "Log real-time meetings, dispatch clinical assets, and maintain compliance-grade records from any device.",
      items: ["Voice-to-form neural logging", "Sample dispatch tracking", "Live data reconciliation"],
    },
    analytics: {
      label: "Analytics",
      heading: "Outcome Analytics",
      desc: "Convert every touchpoint into a measurable, actionable insight that feeds the next interaction cycle.",
      items: ["Sentiment trend dashboards", "Cross-rep benchmarking", "Prescriber impact scoring"],
    },
  };

  const activeTabData = tabs[activeTab];

  return (
    <div className="hero-root">
      <canvas ref={canvasRef} className="hero-canvas" />

      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />

      <div className="hero-grid" />

      <nav className="hero-nav">
        <div className="hero-nav-logo">
          <div className="hero-nav-dot" />
          <span className="hero-nav-brand">MEDCRM</span>
          <span className="hero-nav-ai"> AI</span>
        </div>
        <div className="hero-nav-pill">
          <span className="hero-status-dot" />
          Neural Engine Online
        </div>
      </nav>

      <main className="hero-content">
        <div className="hero-left animate-reveal">
          <div className="hero-eyebrow">
            <span className="eyebrow-badge">LangGraph + Groq</span>
            <span className="eyebrow-sep">·</span>
            <span className="eyebrow-text">Healthcare CRM Platform</span>
          </div>

          <h1 className="hero-h1">
            AI-First CRM for<br />
            <span className="hero-h1-gradient">Healthcare Professionals</span>
          </h1>

          <p className="hero-p">
            Harness natural language to instantly log doctor interactions, extract clinical intelligence, and surface your next best action — powered by LangGraph and Groq's Gemma-2-9b.
          </p>

          <div className="hero-stats">
            <div className="stat-card">
              <div className="stat-value">{count1.toLocaleString()}<span className="stat-plus">+</span></div>
              <div className="stat-label">Interactions Logged</div>
            </div>
            <div className="stat-divider" />
            <div className="stat-card">
              <div className="stat-value">{count2}<span className="stat-pct">%</span></div>
              <div className="stat-label">Sentiment Accuracy</div>
            </div>
            <div className="stat-divider" />
            <div className="stat-card">
              <div className="stat-value">{count3}<span className="stat-ms">ms</span></div>
              <div className="stat-label">Avg. Form Fill Time</div>
            </div>
          </div>

          <button className="hero-cta" onClick={onLaunch}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '10px' }}>
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
            </svg>
            Launch Command Center
          </button>
        </div>

        <div className="hero-right animate-reveal" style={{ animationDelay: "0.2s" }}>
          <div className="hero-panel">
            <div className="panel-tabs">
              {Object.keys(tabs).map((key) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`panel-tab ${activeTab === key ? "active" : ""}`}
                >
                  {tabs[key].label}
                </button>
              ))}
            </div>

            <div className="panel-body">
              <h3 className="panel-heading">{activeTabData.heading}</h3>
              <p className="panel-desc">{activeTabData.desc}</p>
              <ul className="panel-list">
                {activeTabData.items.map((item) => (
                  <li key={item} className="panel-list-item">
                    <span className="panel-list-dot" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="panel-preview">
              <div className="preview-label">NEURAL EXTRACTION PREVIEW</div>
              <div className="preview-row">
                <span className="preview-key">HCP</span>
                <span className="preview-val"> Dr. Alexander Smith</span>
              </div>
              <div className="preview-row">
                <span className="preview-key">Topic</span>
                <span className="preview-val">Cardio-X Phase III</span>
              </div>
              <div className="preview-row">
                <span className="preview-key">Sentiment</span>
                <span className="preview-val" style={{ color: "#10b981" }}>● Positive</span>
              </div>
              <div className="preview-row">
                <span className="preview-key">Follow-up</span>
                <span className="preview-val">Schedule in 2 weeks</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Hero;
export { Hero as HeroOrbitDeck };
