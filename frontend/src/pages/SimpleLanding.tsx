import '../simple.css';

export default function SimpleLanding() {
  const handleLogin = () => {
    window.location.href = '/api/login';
  };

  return (
    <div className="landing-page">
      <header className="header">
        <div className="container">
          <div className="logo">
            <div className="logo-icon">🤖</div>
            <span>Manus-X</span>
          </div>
          <button onClick={handleLogin} className="btn btn-primary">
            Sign in with Replit
          </button>
        </div>
      </header>

      <main className="hero">
        <div className="hero-content">
          <div className="badge">
            <span>✨</span>
            Powered by Google Gemini AI
          </div>
          
          <h1>
            Automate Your Business<br />
            with AI Agents
          </h1>
          
          <p>
            Transform complex workflows into intelligent automations. Let AI agents handle your tasks
            while you focus on what matters most.
          </p>

          <div className="cta-buttons">
            <button onClick={handleLogin} className="btn btn-primary">
              Get Started Free →
            </button>
            <button className="btn btn-secondary">
              View Demo ✨
            </button>
          </div>

          <div className="features">
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>No coding required</h3>
              <p>Create automations with simple natural language prompts.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3>AI-Powered Agents</h3>
              <p>Intelligent agents analyze your goals and create automated workflows in real-time.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure & Scalable</h3>
              <p>Enterprise-grade security with complete data isolation and encrypted storage.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
