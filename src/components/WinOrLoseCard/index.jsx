import Snowfall from 'react-snowfall'

import './index.css'

const LOSE_IMAGE = 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'
const WON_IMAGE = 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'

const WinOrLoseCard = props => {
  const {isWon, onClickPlayAgain, score} = props
  const imageUrl = isWon ? WON_IMAGE : LOSE_IMAGE
  const gameStatus = isWon ? 'You Won' : 'You Lose'
  const scoreLabel = isWon ? 'Best Score' : 'Score'

  return (
    <div className="win-or-lose-card">
        {isWon && <Snowfall color="white" snowflakeCount={120}/>}
        {isWon && score === 12 && <Snowfall color="gold" snowflakeCount={120} />}
        {onClickPlayAgain && !isWon && <Snowfall color="red" snowflakeCount={120} />}
      <div className="details-section">
        <h1 className="game-status">{gameStatus}</h1>
        <p className="current-score-label">{scoreLabel}</p>
        {isWon && score === 12 && <p className='won-para'>You were born to win, but to be a winner, you must plan to win, prepare to win, and expect to win <br/> -- Eshwar Rao</p>}
        {onClickPlayAgain && !isWon && <p className='won-para'>Giving up is the only sure way to fail <br/> -- Eshwar Rao</p>}
        
        <p className="current-score-value">{score}/12</p>
        <button
          className="play-again-button"
          type="button"
          onClick={onClickPlayAgain}
        >
          Play Again
        </button>
      </div>
      <div className="image-selection">
        <img className="win-or-lose-image" src={imageUrl} alt="win or lose" />
      </div>
    </div>
  )
}

export default WinOrLoseCard
