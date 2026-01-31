import { useEffect, useState } from "react";
import "./App.css";
import ShowTimer from "./components/ShowTimer";
import InputTimer from "./components/InputTimer";

function App() {
  const [isStart, setIsStart] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [hours, setHours] = useState(0);
  const [minutes, setminutes] = useState(0);
  const [seconds, setseconds] = useState(0);
  const [timerId, setTimerId] = useState(0);

  const handleStart = () => {
    if (hours < 0 || minutes < 0 || seconds <= 0) {
      alert("Invalid Input");
      return;
    } else {
      setIsStart(true);
    }
  };

  const handlePause = () => {
    setIsPaused(true);
    console.log("this is timer id", timerId);
    clearInterval(timerId);
  };

  const handleResume = () => {
    setIsPaused(false);
    runTimer(seconds, minutes, hours);
  };

  const handleReset = () => {
    setIsStart(false);
    resetTimer();
    console.log("this is timer id", timerId);

    clearInterval(timerId);
  };

  const handleInput = (e) => {
    console.log(e.target.id, e.target.value);
    const value = parseInt(e.target.value);
    const id = e.target.id;

    if (id === "hours") {
      setHours(value);
    } else if (id === "minutes") {
      setminutes(value);
    } else {
      setseconds(value);
    }
  };
  const resetTimer = () => {
    setHours(0);
    setminutes(0);
    setseconds(0);
  };

  const runTimer = (sec, min, hr, tid) => {
    if (sec > 0) {
      setseconds((s) => s - 1);
    } else if (sec === 0 && min > 0) {
      setminutes((m) => m - 1);
      setseconds(59);
    } else {
      setHours((h) => h - 1);
      setseconds(59);
      setminutes(59);
    }

    if (sec === 0 && min === 0 && hr === 0) {
      handleReset();
      clearInterval(tid);
      alert("Timer is finished");
    }
  };
  useEffect(() => {
    let tid;
    if (isStart) {
      tid = setInterval(() => {
        runTimer(seconds, minutes, hours, tid);
      }, 1000);
      console.log("this is tid", tid);

      setTimerId(tid);
    }
    return () => clearInterval(tid);
  }, [isStart, hours, minutes, seconds]);

  return (
    <div className="App">
      <h1>Countdown Timer</h1>

      {!isStart && (
        <InputTimer handleInput={handleInput} handleStart={handleStart} />
      )}

      {isStart && (
        <ShowTimer
          hours={hours}
          minutes={minutes}
          seconds={seconds}
          isPaused={isPaused}
          handlePause={handlePause}
          handleReset={handleReset}
          handleResume={handleResume}
        />
      )}
    </div>
  );
}

export default App;
