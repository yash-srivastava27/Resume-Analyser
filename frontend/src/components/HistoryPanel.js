function HistoryPanel({ history, onOpenAnalysis }) {
  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">History</p>
          <h2>Recent Analysis Runs</h2>
        </div>
        <button className="secondary-button" type="button" onClick={onOpenAnalysis}>
          Open Analyzer
        </button>
      </div>

      {history.length ? (
        <div className="history-table">
          <div className="history-row history-head">
            <span>Resume</span>
            <span>Score</span>
            <span>Fit</span>
            <span>Run At</span>
          </div>

          {history.map((entry) => (
            <div className="history-row" key={entry.id}>
              <span>{entry.fileName}</span>
              <span>{entry.score}%</span>
              <span>{entry.fit}</span>
              <span>{entry.createdAt}</span>
            </div>
          ))}
        </div>
      ) : (
        <p className="empty-copy">
          No saved analyses yet. Analyze a resume and your latest runs will show up here.
        </p>
      )}
    </section>
  );
}

export default HistoryPanel;
