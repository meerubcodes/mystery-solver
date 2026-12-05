import { useCallback, useEffect, useRef, useState } from 'react'
import CaseHeader from './components/CaseHeader'
import ClueCard from './components/ClueCard'
import SuspectCard from './components/SuspectCard'

const caseData = {
  title: 'The Missing Watch',
  story:
    'A valuable watch disappeared from Ali’s house during a small family gathering.',
  suspects: [
    {
      id: 1,
      name: 'Sara',
      role: 'Family Friend',
      description: 'Sara was sitting in the living room during the evening.'
  
    },
    {
      id: 2,
      name: 'Ahmed',
      role: 'Neighbor',
      description: 'Ahmed came to the house to return a borrowed book.'
    },
    {
      id: 3,
      name: 'Hamza',
      role: 'Cousin',
      description: 'Hamza was helping people in the kitchen.'
    }
  ],
  clues: [
    {
      id: 1,
      title: 'The Broken Window',
      description:
        'A small window near the study room was found open, but there was no broken glass.',
      info : 'The window was slightly open from the inside. There were no scratches or signs of forced entry. Dust on the window frame appeared undisturbed',
    },
    {
      id: 2,
      title: 'The Muddy Footprint',
      description:
        'A muddy footprint was found near the study room. It looked like a size 9 shoe.',
      info : 'The footprint was found close to the study room door. The mud was still slightly wet. Investigators noticed a small leaf stuck in the tread pattern',
    },
    {
      id: 3,
      title: 'The Security Camera',
      description:
        'The security camera stopped recording for almost ten minutes during the evening.',
      info :'The camera stopped recording because its power cable had been disconnected. The cable was found behind a cabinet, and there were fingerprints on the plug',
    },
    {
      id: 4,
      title: 'The Shoes',
      description:
        'Ahmed was wearing size 9 shoes, and there was fresh mud on them.',
    info : 'Ahmad shoes had a similar tread pattern to the footprint. However, the leaf found in the footprint did not match any leaves near the house entrance',
    }
  ],
  solution: 2
}

function App() {
  const [selectedSuspect, setSelectedSuspect] = useState(null)
  const [investigatedClues, setInvestigatedClues] = useState([])
  const [caseSolved, setCaseSolved] = useState(false)
  const [showDetails , setShowDetails] = useState(false)
  const [wrongAnswer, setWrongAnswer] = useState(false)
  const [score, setScore] = useState(0)
  const [newClueMessage, setNewClueMessage] = useState(false)

  const resultRef = useRef(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      setNewClueMessage(true)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  const investigateClue = useCallback((clueId) => {
    setInvestigatedClues((previousClues) => {
      if (previousClues.includes(clueId)) {
        return previousClues
      }

      return [...previousClues, clueId]
    })
  }, [])
  const showInfo = (showDetails)=>{
    setShowDetails(!showDetails);
  }
   
 

  const selectSuspect = useCallback((suspectId) => {
    setSelectedSuspect(suspectId)
    setWrongAnswer(false)
  }, [])

  const solveCase = () => {
    if (selectedSuspect === null) {
      return
    }

    if (selectedSuspect === caseData.solution) {
      setCaseSolved(true)
      setScore(100)

      setTimeout(() => {
        resultRef.current?.scrollIntoView({
          behavior: 'smooth'
        })
      }, 100)
    } else {
      setWrongAnswer(true)
      setScore(0)
    }
  }

  const resetCase = () => {
    setSelectedSuspect(null)
    setInvestigatedClues([])
    setCaseSolved(false)
    setWrongAnswer(false)
    setScore(0)
    setNewClueMessage(false)
  }

  return (
    <main className="app">
      <CaseHeader
        title={caseData.title}
        story={caseData.story}
        score={score}
        count = {investigatedClues.length}
        total = {caseData.clues.length}
        info = {showInfo}
      />

      {newClueMessage && !caseSolved && (
        <div className="new-clue-message">
          🔎 Detective! New evidence may help you solve the case.
        </div>
      )}

      <section className="section">
        <h2>🔎 Evidence</h2>

        <div className="clues-grid">
          {caseData.clues.map((clue) => (
            <ClueCard
              key={clue.id}
              clue={clue}
              isInvestigated={investigatedClues.includes(clue.id)}
              onInvestigate={investigateClue}
              moreInfo = {clue.info}
            />
          ))}
        </div>
      </section>

      <section className="section">
        <h2>👥 Suspects</h2>

        <div className="suspects-grid">
          {caseData.suspects.map((suspect) => (
            <SuspectCard
              key={suspect.id}
              suspect={suspect}
              isSelected={selectedSuspect === suspect.id}
              onSelect={selectSuspect}
            />
          ))}
        </div>
      </section>

      <section className="solve-section">
        <button
          className="solve-button"
          onClick={solveCase}
          disabled={caseSolved}
        >
          🔐 Solve Case
        </button>

        {selectedSuspect === null && (
          <p className="hint">
            Select a suspect before solving the case.
          </p>
        )}

        {wrongAnswer && (
          <div className="wrong-result">
            ❌ Wrong suspect! Look carefully at the evidence.
          </div>
        )}

        {caseSolved && (
          <div className="success-result" ref={resultRef}>
            <h2>🎉 Case Solved!</h2>
            <p>
              Excellent detective work! You identified the correct suspect.
            </p>
            <p className="final-score">
              Your Score: {score}/100
            </p>

            <button
              className="reset-button"
              onClick={resetCase}
            >
              🔄 Solve Again
            </button>
          </div>
        )}
      </section>
    </main>
  )
}

export default App