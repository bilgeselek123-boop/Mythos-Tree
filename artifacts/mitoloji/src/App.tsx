import { MythologyTree } from "@/components/MythologyTree";

function App() {
  return (
    <div className="app-root">
      <header className="app-header">
        <div className="header-inner">
          <div className="header-logo">
            <span className="header-icon">⚡</span>
            <div>
              <h1 className="header-title">Mitoloji &amp; Dinler</h1>
              <p className="header-subtitle">Tanrıların, efsanelerin ve inançların dünyası</p>
            </div>
          </div>
          <nav className="header-nav">
            <button className="nav-tab active">Yunan Mitolojisi</button>
            <button className="nav-tab coming-soon">Roma Mitolojisi <span className="soon-badge">Yakında</span></button>
            <button className="nav-tab coming-soon">Kuzey Mitolojisi <span className="soon-badge">Yakında</span></button>
            <button className="nav-tab coming-soon">Mısır Mitolojisi <span className="soon-badge">Yakında</span></button>
          </nav>
        </div>
      </header>
      <MythologyTree />
    </div>
  );
}

export default App;
