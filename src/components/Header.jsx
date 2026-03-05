import './Header.css'

export default function Header({ isHomePage = false }) {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo-section">
          <div className="logo">
            <span className="logo-icon">📊</span>
            <h1>ProjectFlow</h1>
          </div>
        </div>
        
        {!isHomePage && (
          <div className="header-actions">
            <input type="text" placeholder="Search projects..." className="search-bar" />
            <button className="btn-create">+ New Project</button>
            <div className="user-profile">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=User" alt="User" />
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
