export default function ResultCard({ result }) {
  if (!result) return null;

  const { matched, missing, score } = result;

  return (
    <div className="result-card">
      <h2 className="result-title">Resume Match Analysis</h2>

      {/* Score Circle */}
      <div className="score-section">
        <div className="score-circle">
          <span className="score-number">{score}%</span>
          <span className="score-label">Match Score</span>
        </div>

        <div className="score-summary">
          <p>
            Your resume matches <strong>{matched.length}</strong> out of{" "}
            <strong>{matched.length + missing.length}</strong> required skills.
          </p>
          <p>
            {score >= 80 && "Excellent! Your resume is highly relevant for this role."}
            {score >= 60 && score < 80 && "Good! A few improvements can make your resume perfect."}
            {score < 60 && "Your resume needs improvement to match this job description better."}
          </p>
        </div>
      </div>

      {/* Matched Skills */}
      <div className="skills-section">
        <h3>Matched Skills</h3>
        <div className="skill-badges">
          {matched.length > 0 ? (
            matched.map((skill, i) => (
              <span key={i} className="skill green">{skill}</span>
            ))
          ) : (
            <p className="empty-text">No matched skills found.</p>
          )}
        </div>
      </div>

      {/* Missing Skills */}
      <div className="skills-section">
        <h3>Missing Skills</h3>
        <div className="skill-badges">
          {missing.length > 0 ? (
            missing.map((skill, i) => (
              <span key={i} className="skill red">{skill}</span>
            ))
          ) : (
            <p className="empty-text">You have all the required skills! Great job.</p>
          )}
        </div>
      </div>

      {/* Recommendations Section */}
      <div className="recommendations">
        <h3>Recommendations</h3>
        <ul>
          {missing.length > 0 ? (
            <>
              <li>Consider adding the missing skills to your resume if you have experience in them.</li>
              <li>Tailor your resume summary to highlight your strongest matched skills.</li>
              <li>Use strong action verbs and measurable achievements that relate to this job.</li>
            </>
          ) : (
            <li>Your resume is extremely well-aligned. Apply confidently!</li>
          )}
        </ul>
      </div>
    </div>
  );
}
