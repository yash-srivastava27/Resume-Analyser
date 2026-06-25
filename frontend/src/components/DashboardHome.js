function DashboardHome({ analysis, history, onStartAnalysis }) {
  const latestRun = history[0];
  const totalRuns = history.length;
  const averageScore = totalRuns
    ? Math.round(history.reduce((sum, item) => sum + item.score, 0) / totalRuns)
    : 0;

  return (
    <>
      <section className="panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Dashboard</p>
            <h2>Resume Analyzer Overview</h2>
          </div>
          <button className="secondary-button" type="button" onClick={onStartAnalysis}>
            Start New Analysis
          </button>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <span>Total Analyses</span>
            <strong>{totalRuns}</strong>
          </div>
          <div className="stat-card">
            <span>Average Match Score</span>
            <strong>{averageScore}%</strong>
          </div>
          <div className="stat-card">
            <span>Latest Recommendation</span>
            <strong>{analysis?.fit || "No analysis yet"}</strong>
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Recent Activity</p>
            <h2>Latest Analysis Snapshot</h2>
          </div>
        </div>

        {latestRun ? (
          <div className="snapshot-grid">
            <div className="snapshot-card">
              <span>Resume</span>
              <strong className="snapshot-file-name" title={latestRun.fileName}>
                {latestRun.fileName}
              </strong>
            </div>
            <div className="snapshot-card">
              <span>Score</span>
              <strong>{latestRun.score}%</strong>
            </div>
            <div className="snapshot-card">
              <span>Matched Skills</span>
              <strong>{latestRun.matchedCount}</strong>
            </div>
            <div className="snapshot-card">
              <span>Missing Skills</span>
              <strong>{latestRun.missingCount}</strong>
            </div>
          </div>
        ) : (
          <p className="empty-copy">
            Run your first analysis to populate this dashboard with useful resume insights.
          </p>
        )}
      </section>
    </>
  );
}

export default DashboardHome;
