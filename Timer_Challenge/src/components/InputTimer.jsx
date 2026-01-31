import React from 'react'

const InputTimer = ({handleInput, handleStart}) => {
  return (
    <div className="input-container">
      <div className="input-box">
        <input
          id="hours"
          className="timer-box-start"
          type="text"
          placeholder="HH"
          onChange={handleInput}
        />
        <span>:</span>
        <input
          id="minutes"
          className="timer-box-start"
          type="text"
          placeholder="MM"
          onChange={handleInput}
        />
        <span>:</span>
        <input
          id="seconds"
          className="timer-box-start"
          type="text"
          placeholder="SS"
          onChange={handleInput}
        />
      </div>
      <button className="timer-button" onClick={handleStart}>
        Start
      </button>
    </div>
  );
}

export default InputTimer