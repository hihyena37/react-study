import React, { useState, useEffect } from "react";

const Test1 = () => {
  let [count, setCount] = useState(10);
  let [running, setRunning] = useState(false);
  let [completed, setCompleted] = useState(false);

  // 시작했을 때
  let start = () => {
    if (count > 0 && !running) {
      setRunning(true);
      setCompleted(false);
    }
  };

  useEffect(() => {
    let timer;
    if (running && count > 0) {
      timer = setInterval(() => {
        setCount((times) => times - 1);
      }, 1000);
    } else if (count === 0 && running) {
      setCompleted(true);
      setRunning(false);
    }

    return () => clearInterval(timer);
  }, [count, running]);

  let reset = () => {
    setCount(10);
    setRunning(false);
    setCompleted(false);
  };

  return (
    <>
      <h3>카운트 다운</h3>
      {!completed && <h3>{count} 초</h3>}

      {completed && <h3>종료!</h3>}
      <button type="button" onClick={start}>
        시작
      </button>
      <button type="button" onClick={reset}>
        리셋
      </button>
    </>
  );
};

export default Test1;
