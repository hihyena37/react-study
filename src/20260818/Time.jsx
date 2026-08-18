import React, { useEffect, useState } from "react";

const Time = () => {
    let [count, setCount] = useState(0);
    let [running, setRunning] = useState(false);
    
    useEffect(()=>{
        console.log(count,running);

        let interval;
        if(running){
            interval = setInterval(()=>{
                setCount((time)=>time + 1)
            },1000)
        }
        return()=>clearInterval(interval)
    },[count,running]);
    

    // 초기화
    let reset = ()=>{
        setCount(0)
        setRunning(false)
    }
    return (
    <>
      <h1>타이머 : {count}초</h1>
      <button type="button" onClick={()=>setRunning(true)}>시작</button>
      <button type="button" onClick={()=>setRunning(false)}>정지</button>
      <button type="button" onClick={reset}>초기화</button>
    </>
  );
};

export default Time;
