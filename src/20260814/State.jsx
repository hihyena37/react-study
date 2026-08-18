import React from "react";
import { useState } from "react";

const State = () => {
    let [count , setCount] = useState(0);
    // 카운트 상태변수 / 초기값 : 0
    
    let plus = () => {
        setCount(count + 1);
    }
    // 플러스 변수 / 카운트에 + 1 하라

    let minus = () => {
        setCount(count - 1);
    }
    // 마이너스 변수 / 카운트에 - 1 하라

    let reset = () => {
        setCount(0);
    }
    // 리셋 변수 / 0 으로 만들라...

  return (
    <>
      <h2>count : {count}</h2>
      <button type="button" onClick={plus}>1더하기</button>
      <button type="button" onClick={minus}>1빼기</button>
      <button type="button" onClick={reset}>초기화</button>
    </>
  );
};

export default State;
