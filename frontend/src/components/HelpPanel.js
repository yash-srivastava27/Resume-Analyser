function HelpPanel({ onStartAnalysis }) {
  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Help</p>
          <h2>How To Use The Analyzer</h2>
        </div>
      </div>

      <div className="help-list">
        <div className="help-item">
          <strong>1. Upload a resume PDF</strong>
          <p>Choose a clean PDF so the backend can read the text correctly.</p>
        </div>
        <div className="help-item">
          <strong>2. Paste the job description</strong>
          <p>Add the JD for the role you want to compare against.</p>
        </div>
        <div className="help-item">
          <strong>3. Review matched and missing skills</strong>
          <p>The app highlights where the resume aligns and where it needs improvement.</p>
        </div>
      </div>

      <button className="secondary-button" type="button" onClick={onStartAnalysis}>
        Go To Analysis
      </button>
    </section>
  );
}

export default HelpPanel;
