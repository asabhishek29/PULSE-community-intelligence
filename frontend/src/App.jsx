import { useState } from "react";
import {
  Radio,
  MapPin,
  ArrowRight,
  Activity,
  ShieldAlert,
  Users,
  TrendingUp,
} from "lucide-react";

function App() {
  const [activeSection, setActiveSection] = useState("home");

  const signals = [
    {
      title: "Water Supply",
      reports: 43,
      growth: "+280%",
      status: "Emerging",
    },
    {
      title: "Waste Collection",
      reports: 31,
      growth: "+150%",
      status: "Growing",
    },
    {
      title: "Street Safety",
      reports: 18,
      growth: "+90%",
      status: "Watch",
    },
  ];

  const scrollToSection = (section) => {
    setActiveSection(section);

    const element = document.getElementById(section);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="app">
      {/* NAVIGATION */}

      <nav className="navbar">
        <div className="brand" onClick={() => scrollToSection("home")}>
          <div className="brand-icon">
            <Radio size={20} />
          </div>

          <span>PULSE</span>
        </div>

        <div className="nav-links">
          <button onClick={() => scrollToSection("home")}>
            Home
          </button>

          <button onClick={() => scrollToSection("pulse")}>
            Community Pulse
          </button>

          <button onClick={() => scrollToSection("signals")}>
            Signals
          </button>
        </div>

        <button
          className="nav-report"
          onClick={() => scrollToSection("report")}
        >
          Report a Signal
          <ArrowRight size={17} />
        </button>
      </nav>

      {/* HERO */}

      <main>
        <section id="home" className="hero">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="status-dot"></span>
              COMMUNITY INTELLIGENCE
            </div>

            <h1>
              Small signals.
              <br />
              <span>Bigger picture.</span>
            </h1>

            <p className="hero-description">
              PULSE turns everyday observations from people into
              meaningful community patterns — helping identify
              emerging problems before they become crises.
            </p>

            <div className="hero-actions">
              <button
                className="primary-button"
                onClick={() => scrollToSection("report")}
              >
                Report a Signal
                <ArrowRight size={18} />
              </button>

              <button
                className="secondary-button"
                onClick={() => scrollToSection("pulse")}
              >
                Explore the Pulse
              </button>
            </div>

            <div className="hero-note">
              <MapPin size={15} />
              Built around your community
            </div>
          </div>

          {/* SIGNAL VISUAL */}

          <div className="signal-visual">
            <div className="visual-glow"></div>

            <div className="signal-orbit orbit-one">
              <div className="signal-node node-red"></div>
            </div>

            <div className="signal-orbit orbit-two">
              <div className="signal-node node-yellow"></div>
            </div>

            <div className="signal-orbit orbit-three">
              <div className="signal-node node-green"></div>
            </div>

            <div className="pulse-core">
              <Activity size={34} />
              <span>PULSE</span>
              <small>Detecting patterns</small>
            </div>
          </div>
        </section>

        {/* QUICK STATS */}

        <section className="stats-section">
          <div className="stat-card">
            <Users size={22} />
            <div>
              <strong>124</strong>
              <span>Signals today</span>
            </div>
          </div>

          <div className="stat-card">
            <TrendingUp size={22} />
            <div>
              <strong>+34%</strong>
              <span>Weekly activity</span>
            </div>
          </div>

          <div className="stat-card">
            <ShieldAlert size={22} />
            <div>
              <strong>3</strong>
              <span>Emerging issues</span>
            </div>
          </div>
        </section>

        {/* COMMUNITY PULSE */}

        <section id="pulse" className="section">
          <div className="section-heading">
            <div>
              <span className="section-label">LIVE COMMUNITY PULSE</span>

              <h2>
                What's changing
                <br />
                around you?
              </h2>
            </div>

            <p>
              PULSE looks at location, frequency and similarity
              between signals to identify patterns.
            </p>
          </div>

          <div className="issue-grid">
            {signals.map((signal) => (
              <button className="issue-card" key={signal.title}>
                <div className="issue-top">
                  <span className="issue-status">
                    {signal.status}
                  </span>

                  <TrendingUp size={18} />
                </div>

                <h3>{signal.title}</h3>

                <div className="issue-number">
                  {signal.reports}
                  <span> signals</span>
                </div>

                <div className="issue-growth">
                  {signal.growth} this week
                </div>

                <div className="card-arrow">
                  <ArrowRight size={18} />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* REPORT */}

        <section id="report" className="report-section">
          <div>
            <span className="section-label">
              YOUR VOICE MATTERS
            </span>

            <h2>
              Notice something?
              <br />
              <span>Send a signal.</span>
            </h2>

            <p>
              You don't need to know what category it belongs to.
              Just tell PULSE what you noticed.
            </p>
          </div>

          <button
            className="primary-button large"
            onClick={() =>
              alert("Signal reporting interface coming next!")
            }
          >
            Report a Signal
            <ArrowRight size={19} />
          </button>
        </section>

        {/* SIGNALS */}

        <section id="signals" className="section">
          <div className="section-heading">
            <div>
              <span className="section-label">
                HOW PULSE WORKS
              </span>

              <h2>
                From a small observation
                <br />
                to a bigger picture.
              </h2>
            </div>
          </div>

          <div className="process-grid">
            <div className="process-card">
              <span>01</span>
              <h3>People notice</h3>
              <p>
                Someone notices something changing in their
                neighborhood.
              </p>
            </div>

            <div className="process-card">
              <span>02</span>
              <h3>Signals connect</h3>
              <p>
                Similar observations are grouped by time,
                location and meaning.
              </p>
            </div>

            <div className="process-card">
              <span>03</span>
              <h3>Patterns emerge</h3>
              <p>
                PULSE highlights unusual increases and
                emerging community issues.
              </p>
            </div>

            <div className="process-card">
              <span>04</span>
              <h3>Act earlier</h3>
              <p>
                Communities and authorities can respond before
                a small issue becomes a larger problem.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}

      <footer>
        <div className="brand">
          <div className="brand-icon">
            <Radio size={18} />
          </div>

          <span>PULSE</span>
        </div>

        <p>
          Small signals. Bigger picture.
        </p>
      </footer>
    </div>
  );
}

export default App;