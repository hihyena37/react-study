import React from "react";
import { useState } from "react";

const App = () => {
  let count1 = 0; // 일반변수

  let [count2, setCount2] = useState(0); // 변하는 상태변수
  
  let plus = () => {
    count1 ++;
    console.log(count1 + " >>>> count1")
    
    setCount2(count2 + 1)
    console.log(count2 + " >>>> count2")
  }

  return (
    <>
      {/*
     ⭐⭐⭐⭐⭐
     State : 상태변수를 정의하고 업데이트를 하는데 사용

     1. useState > react 호출 해서 사용
     import {useState} from "react";

     2. let [State, setState] = useState(상태의 초기값);
     state : 현재 상태값 / 일반 변수처럼 변경할 수 있음
     setState : 상태를 업데이트하기 위한 함수 > 비동기적으로 동작
     state 사용한이름 첫글자는 반드시 대문자!! 표기

     */}

      <h2>count1 : {count1} 일반변수</h2>
      <h2>count2 : {count2} state값</h2>
      <button type="button" onClick={plus}> 1증가 </button>

      {/* 
      1. 유저가 버튼을 클릭
      2. count2 + 1해서 0 → 1 됨 // count2 → 아직변화없음
      3. setState 함수 호출
      4. console 실행
      일반변수값은 1로 보이고 state 값은 아직 변하지 않았기 때문에 그전에 값이 그대로 보인다
      5. plus 함수 종료
      6. 컴포넌트 함수가 다시 실행 리렌더
      7. 일반변수 count1은 count1=0 을 거치면서 다시 초기화됨
      8. state 값은 update 되면서 다시 렌더링 함
      
      */}
    </>
  );
};

export default App;
