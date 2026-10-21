import { memo } from 'react'

const ClueCard = memo(function ClueCard({
  clue,
  isInvestigated,
  onInvestigate
}) {
  return (
    <article className={`clue-card ${isInvestigated ? 'investigated' : ''}`}>
      <div className="clue-top">
        <span>CLUE #{clue.id}</span>

        {isInvestigated && (
          <span className="investigated-label">
            Investigated ✓
          </span>
        )}
      </div>

      <h3>{clue.title}</h3>

      <p>{clue.description}</p>

      {!isInvestigated && (
        <button
          className="investigate-button"
          onClick={() => onInvestigate(clue.id)}
        >
          Investigate
        </button>
      )}
    </article>
  )
})

export default ClueCard