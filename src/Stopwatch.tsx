import React, { useState, useRef } from "react";
import styles from "./Stopwatch.module.css";

const Stopwatch: React.FC = () => {
  const [time, setTime] = useState(0);
  const intervalRef = useRef<number | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const startTimer = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
      setIsRunning(false);
      return;
    }

    intervalRef.current = window.setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);
    setIsRunning(true);
  };

  const resetTimer = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setTime(0);
  };

  const formatTime = () => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>Stopwatch</h1>
      <p className={styles.time}>Time: {formatTime()}</p>

      <div className={styles.buttons}>
        <button className={styles.btn} onClick={startTimer} name={isRunning ? "Stop" : "Start"}>
          {isRunning ? "Stop" : "Start"}
        </button>
        <button className={styles.btn} onClick={resetTimer} name="Reset">
          Reset
        </button>
      </div>
    </div>
  );
};

export default Stopwatch;
