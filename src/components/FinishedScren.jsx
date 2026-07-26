
import  "../style/FinishedPage.css"
const FinishedScren = ({onReset , eventName}) => {
  return (
    <div className="overlay" onClick={onReset}>
    <div className="modal-container" onClick={(e) => e.stopPropagation()}>
      <button className="close-btn" onClick={onReset}>✖</button>
      <h2>Time is Up! 🎉</h2>
      <p>The countdown for {eventName} is over!</p>
    </div>
    </div>
  )
}

export default FinishedScren;