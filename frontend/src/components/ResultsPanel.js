import ScoreRing from "./ScoreRing";
import SkillGroup from "./SkillGroup";
import { BulbIcon, MissingIcon, StackIcon } from "./icons";

function EmptyResults() {
  return (
    <section className="panel panel-results empty-state">
      <p className="eyebrow">Analysis Results</p>
      <h2>Results will appear here</h2>
      <p>
        Upload a resume, paste the job description, and run the analyzer to see
        score, matched skills, missing skills, and improvement suggestions.
      </p>
    </section>
  );
}

function ResultsPanel({ analysis }) {
  if (!analysis) {
    return <EmptyResults />;
  }

  return (
    <section className="panel panel-results">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Analysis Results</p>
          <h2>Candidate Fit Overview</h2>
        </div>
      </div>

      <div className="results-layout">
        <div className="score-column">
          <ScoreRing score={analysis.score} />
          <div className="score-summary">
            <p className="score-label">Recommendation</p>
            <h3>{analysis.fit}</h3>
            {analysis.resultText && <p>{analysis.resultText}</p>}
          </div>
        </div>

        <div className="details-column">
          <SkillGroup
            title="Matched Skills"
            icon={<StackIcon />}
            items={analysis.matched}
            tone="success"
            emptyLabel="No matched skills detected yet."
          />

          <SkillGroup
            title="Missing Skills"
            icon={<MissingIcon />}
            items={analysis.missing}
            tone="danger"
            emptyLabel="No missing skills. The resume covers the detected requirements."
          />

          <div className="suggestion-block">
            <div className="section-title">
              <span className="section-icon section-icon-warning">
                <BulbIcon />
              </span>
              <h3>AI Improvement Suggestions</h3>
            </div>

            <ul className="suggestion-list">
              {analysis.suggestions.map((suggestion) => (
                <li key={suggestion}>{suggestion}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ResultsPanel;
