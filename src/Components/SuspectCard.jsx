import { memo } from 'react'

const SuspectCard = memo(function SuspectCard({
  suspect,
  isSelected,
  onSelect
}) {
  return (
    <article
      className={`suspect-card ${isSelected ? 'selected' : ''}`}
      onClick={() => onSelect(suspect.id)}
    >
      <div className="suspect-avatar">
        {suspect.name.charAt(0)}
      </div>

      <h3>{suspect.name}</h3>

      <p className="role">
        {suspect.role}
      </p>

      <p>
        {suspect.description}
      </p>

      {isSelected && (
        <div className="selected-label">
          ✓ Selected
        </div>
      )}
    </article>
  )
})

export default SuspectCard