import { AnalysisIcon, DashboardIcon, HelpIcon, HistoryIcon, SettingsIcon } from "./icons";

const navItems = [
  { label: "Dashboard", icon: <DashboardIcon /> },
  { label: "Analysis", icon: <AnalysisIcon /> },
  { label: "History", icon: <HistoryIcon /> },
  { label: "Settings", icon: <SettingsIcon /> },
  { label: "Help", icon: <HelpIcon /> },
];

function Sidebar({ activeView, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">AI</div>
        <div>
          <p className="brand-title">AI Resume Analyzer</p>
          <p className="brand-subtitle">Precision hiring companion</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={`nav-item ${activeView === item.label ? "is-active" : ""}`}
            type="button"
            onClick={() => onNavigate(item.label)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
