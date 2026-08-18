import React from "react";
import { useState } from "react";

const State1 = () => {
  let [text, setText] = useState('');
  let change = (e) => {
    setText(e.target.value);
  };

  ////////////////////////////////////////////////

  let [btn, setBtn] = useState(false); // 꺼져있는 상태
  let toggle = ()=>{
    setBtn(!btn);
  }

  return (
    <div>
      {/*
      텍스트 입력 
      1. 초기값 빈 문자열 '' 시작
      2. value 속성 input의 값을 상태와 연결
      3. onChange 이벤트 입력이 변경될때마다 실행
      4. e.target.value → 현재 input 에 입력된 값 setText 업데이트
      */}
      <input type="text" value={text} onChange={change} />
      <p>입력한 내용 : {text}</p>



      {/* 
      토글버튼  / 삼항연산자 (조건부렌더링)
      불리언상태 ; true/false 를 다루는 상태
      btn 현재값의 반대로 전화하는 함수 → !(부정연산자)
      삼항연산자 → 조건 ? 참결과 : 거짓결과 → 활용 
      */}
      <h1>상태 : {btn ? "on" : "off"}</h1>
      <button type="button" onClick={toggle}>토글</button>



    </div>
  );
};

export default State1;
