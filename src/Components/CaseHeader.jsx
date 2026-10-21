function CaseHeader({ title, story, score }) {
  return (
    <header className="case-header">
      <p className="case-number">CASE #007</p>

      <h1>🕵️ {title}</h1>

      <p className="story">
        {story}
      </p>

      <div className="score">
        Score: {score}
      </div>
    </header>
  )
}

export default CaseHeader