import { useState } from 'react'
import './App.css'

function App() {
  const [liked, setLiked] = useState(false)

  return (
    <div className="container">
      <button
        id="likeBtn"
        className={`like-btn${liked ? ' liked' : ''}`}
        onClick={() => setLiked(!liked)}
      >
        {liked ? '❤️' : '🤍'}
      </button>
    </div>
  )
}

export default App
