import heroImage from "../assets/hero.png";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">BUILD POWER. MOVE BETTER.</p>
          <h1>Train with confidence, get stronger every day.</h1>
          <p className="hero-text">
            Join IRONCORE and access 24/7 gym entry, expert coaching, recovery tools,
            and a community that lifts you up.
          </p>
          <div className="hero-actions">
            <a href="#features" className="btn-primary">Start free trial</a>
            <a href="#about" className="btn-tertiary">Explore our classes</a>
          </div>
          <div className="hero-stats">
            <div>
              <strong>24/7</strong>
              <span>Access</span>
            </div>
            <div>
              <strong>4.9/5</strong>
              <span>Member rating</span>
            </div>
            <div>
              <strong>30+</strong>
              <span>Weekly classes</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-frame">
            <img className="hero-image" src={heroImage} alt="Gym training environment" />
            <div className="hero-card">
              <p className="hero-card-title">Strength Coaching</p>
              <p>
                Programs built around your goals, with guided technique and recovery plans.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

