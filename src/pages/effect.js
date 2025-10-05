import { useEffect, useState } from "react";

export default function Stopwatch() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const handleStartStop = () => {
    setIsRunning((prev) => !prev);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
  };

  const formatTime = () => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  };

  return (
    <div style={{
      textAlign: "center",
      marginTop: "100px",
      fontFamily: "Arial, sans-serif"
    }}>
      <h1>⏱ Stopwatch</h1>
      <h2 style={{ fontSize: "48px", margin: "20px 0" }}>{formatTime()}</h2>

      <button
        onClick={handleStartStop}
        style={{
          backgroundColor: isRunning ? "#ff00b3ff" : "#00ff6aff",
          color: "white",
          border: "none",
          padding: "10px 20px",
          fontSize: "18px",
          borderRadius: "10px",
          cursor: "pointer",
        }}
      >
        {isRunning ? "Stop" : "Start"}
      </button>

      <button
        onClick={handleReset}
        style={{
          backgroundColor: "    #ff0095ff",
          color: "white",
          border: "none",
          padding: "10px 20px",
          fontSize: "18px",
          borderRadius: "10px",
          marginLeft: "10px",
          cursor: "pointer",
        }}
      >
        Reset
      </button>
    </div>
  );
}
