function Hero() {
  return (
    <section id="hero" className="hero">

      <div className="hero-content">

        <span className="hero-badge">
          🚀 AI Powered Career Assistant
        </span>

        <h1>
          Find Your Dream Career with AI
        </h1>

        <p>
          CareerCompass AI helps students discover career paths,
          improve resumes, prepare for interviews,
          and build job-ready skills through
          intelligent AI guidance.
        </p>

        <div className="hero-buttons">

        <a href="#chat" className="primary-btn">
            Try AI Assistant
        </a>

        <a href="#features" className="secondary-btn">
            Explore Features
        </a>

        </div>

      </div>

      <div className="hero-stats">

        <div className="stat-card">
          <h2>100+</h2>
          <p>Career Resources</p>
        </div>

        <div className="stat-card">
          <h2>50+</h2>
          <p>Interview Questions</p>
        </div>

        <div className="stat-card">
          <h2>Resume</h2>
          <p>Improvement Tips</p>
        </div>

        <div className="stat-card">
          <h2>24/7</h2>
          <p>AI Guidance</p>
        </div>

      </div>

      <div className="scroll-indicator">
        ↓ Scroll to explore
      </div>

    </section>
  );
}

export default Hero;