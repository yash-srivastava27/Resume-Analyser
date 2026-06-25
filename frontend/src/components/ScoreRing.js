function ScoreRing({ score }) {
  const ringStyle = {
    background: `conic-gradient(#36c972 0 ${score}%, #e9edf7 ${score}% 100%)`,
  };

  return (
    <div className="score-ring" style={ringStyle}>
      <div className="score-ring-inner">
        <p>Job Match Score:</p>
        <strong>{score}%</strong>
      </div>
    </div>
  );
}

export default ScoreRing;
