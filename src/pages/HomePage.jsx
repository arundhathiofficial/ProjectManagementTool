import Header from '../components/Header'
import './HomePage.css'

export default function HomePage() {
  return (
    <div className="home-page">
      <Header isHomePage={true} />
      
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Manage Your Projects Like a Pro
          </h1>
          <p className="hero-subtitle">
            ProjectFlow helps teams collaborate efficiently, track progress, and deliver projects on time
          </p>
          <div className="hero-actions">
            <button className="btn-primary">Get Started Free</button>
            <button className="btn-secondary">Watch Demo</button>
          </div>
        </div>
        <div className="hero-illustration">
          <img src="https://dummyimage.com/500x500/667eea/ffffff?text=Project+Management" alt="Project Management" className="hero-image" />
        </div>
      </section>

      <section className="features">
        <h2 className="section-title">Why Choose ProjectFlow?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <img src="https://dummyimage.com/200x200/667eea/ffffff?text=Task+Tracking" alt="Smart Task Tracking" className="feature-image" />
            <h3>Smart Task Tracking</h3>
            <p>Organize and prioritize tasks with kanban boards, sprints, and custom workflows</p>
          </div>

          <div className="feature-card">
            <img src="https://dummyimage.com/200x200/764ba2/ffffff?text=Team+Collab" alt="Team Collaboration" className="feature-image" />
            <h3>Team Collaboration</h3>
            <p>Real-time updates, comments, and file sharing to keep your team in sync</p>
          </div>

          <div className="feature-card">
            <img src="https://dummyimage.com/200x200/667eea/ffffff?text=Analytics" alt="Advanced Analytics" className="feature-image" />
            <h3>Advanced Analytics</h3>
            <p>Track progress with detailed reports, burndown charts, and team metrics</p>
          </div>

          <div className="feature-card">
            <img src="https://dummyimage.com/200x200/764ba2/ffffff?text=Lightning+Fast" alt="Lightning Fast" className="feature-image" />
            <h3>Lightning Fast</h3>
            <p>Optimized performance ensures smooth experience even with large projects</p>
          </div>

          <div className="feature-card">
            <img src="https://dummyimage.com/200x200/667eea/ffffff?text=Security" alt="Enterprise Security" className="feature-image" />
            <h3>Enterprise Security</h3>
            <p>Bank-level encryption and compliance with industry standards</p>
          </div>

          <div className="feature-card">
            <img src="https://dummyimage.com/200x200/764ba2/ffffff?text=Integrations" alt="Integrations" className="feature-image" />
            <h3>Integrations</h3>
            <p>Connect with your favorite tools like Slack, GitHub, and Jira</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Transform Your Project Management?</h2>
          <p>Join thousands of teams already using ProjectFlow</p>
          <button className="btn-cta">Start Your Free Trial Today</button>
        </div>
      </section>

      <section className="recent-projects">
        <h2 className="section-title">Recent Projects</h2>
        <div className="projects-showcase">
          <div className="project-showcase-card">
            <img src="https://dummyimage.com/300x200/667eea/ffffff?text=Design+System" alt="Design System" className="showcase-image" />
            <h3>Design System</h3>
            <p className="showcase-desc">Brand guidelines and UI components</p>
            <div className="showcase-stats">
              <span>8 members</span>
              <span>45 tasks</span>
            </div>
          </div>

          <div className="project-showcase-card">
            <img src="https://dummyimage.com/300x200/764ba2/ffffff?text=Backend+API" alt="Backend API" className="showcase-image" />
            <h3>Backend API</h3>
            <p className="showcase-desc">RESTful API development</p>
            <div className="showcase-stats">
              <span>6 members</span>
              <span>32 tasks</span>
            </div>
          </div>

          <div className="project-showcase-card">
            <img src="https://dummyimage.com/300x200/667eea/ffffff?text=Mobile+App" alt="Mobile App" className="showcase-image" />
            <h3>Mobile App</h3>
            <p className="showcase-desc">Cross-platform mobile application</p>
            <div className="showcase-stats">
              <span>10 members</span>
              <span>67 tasks</span>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>ProjectFlow</h4>
            <p>Modern project management for modern teams</p>
          </div>
          <div className="footer-section">
            <h4>Product</h4>
            <ul>
              <li><a href="#">Features</a></li>
              <li><a href="#">Pricing</a></li>
              <li><a href="#">Security</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Company</h4>
            <ul>
              <li><a href="#">About</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Legal</h4>
            <ul>
              <li><a href="#">Privacy</a></li>
              <li><a href="#">Terms</a></li>
              <li><a href="#">Cookies</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 ProjectFlow. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
