import { memo , useState } from 'react'


const ClueCard = memo(function ClueCard({
  clue,
  isInvestigated,
  onInvestigate ,

}) {
  const [showDetails , setShowDetails] = useState(false)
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
        <button className='investigate-button' onClick={()=>setShowDetails(!showDetails)}>{showDetails ? 'Hide Details' : 'View Details'}</button>
      
      {showDetails &&(
        <p>{clue.info}</p>
      )}
      
    
    </article>
  )
})

export default ClueCard