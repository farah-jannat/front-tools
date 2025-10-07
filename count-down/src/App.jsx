import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import InputTimer from "./input-timer";
import ShowTimer from "./show-timer";

function App() {
  const [count, setCount] = useState(0);
  const [isStart, setIsStart] = useState(false);
  const [hour, setHour] = useState(0);
  const [min, setMin] = useState(0);
  const [sec, setSec] = useState(0);
  const [timerId, setTimerId] = useState(0);
  const [isPaused, setIspaused] = useState(false);

  const handleStart = () => {
    if (hour < 0 || min < 0 || sec < 0) {
      alert("invalid input");
      setIsStart(false);
    } else {
      setIsStart(true);
    }
  };
  const handleInput = (e) => {
    if (e.target.id === "hour") {
      setHour(e.target.value);
    } else if (e.target.id === "min") {
      setMin(e.target.value);
    } else {
      setSec(e.target.value);
    }
  };
  const resetTimer = () => {
    setHour(0);
    setMin(0);
    setSec(0);
    clearInterval(timerId);
  };
  const handleReset = () => {
    setIsStart(false);
    resetTimer();
  };
  const countdown = (hour, min, sec) => {
    if (sec > 0) {
      setSec((s) => s - 1);
    } else if (sec === 0 && min > 0) {
      setMin((m) => m - 1);
      setSec(59);
    } else if (min === 0) {
      setHour((h) => h - 1);
      setMin(59);
      setSec(59);
    }

    if (sec === 0 && min === 0 && hour === 0) {
      setIsStart(false);
      resetTimer();
      return;
    }
  };
  const handlePause = () => {
    setIspaused(true);
    clearInterval(timerId);
  };
  const handleResume = () => {
    setIspaused(false);
    countdown(hour, min, sec);
  };

  console.log("hour", hour);
  useEffect(() => {
    let tid;
    if (isStart) {
      tid = setInterval(() => {
        countdown(hour, min, sec);
      }, [1000]);
      setTimerId(tid);
    }
    return () => {
      clearInterval(tid);
    };
  }, [isStart, hour, min, sec]);
  return (
    <>
      <div className="m-[100px] w-[226px]">
        {!isStart ? (
          <InputTimer handleInput={handleInput} handleStart={handleStart} />
        ) : (
          <ShowTimer
            hour={hour}
            min={min}
            sec={sec}
            handlePause={handlePause}
            handleResume={handleResume}
            handleReset={handleReset}
            isPaused={isPaused}
          />
        )}
      </div>
    </>
  );
}

export default App;
