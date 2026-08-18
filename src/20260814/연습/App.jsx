import React, { useState } from "react";

const App = () => {
  let [text, setText] = useState("");

  //input의 값이 변경될 때 실행할 함수
  let c = (e) => {
    setText(e.target.value);
    // e.target은 이벤트가 발생한 HTML 요소를 의미
    // 현재 이벤트가 발생한 요소는 아래의 input
    // e.target = input 요소
    // / e.target.value는 input에 현재 입력된 값
  };


  let [btn, setBtn] = useState(false);
  let [count,setCount] = useState(12);
  let like =()=>{
    if(btn === false){
      setBtn(true);
      setCount(count + 1);
      // 버튼 = false = ♡ 일때 클릭 시 { 실행문 }으로 바꾸기 

    }else{
      setBtn(false);
      setCount(count - 1);
    }
    // 버튼 = true = ♥ 일때 클릭 시 { 실행문 }으로 바꾸기
  }

  return (
    <>
      {/* 
      onChange : 입력 요소의 값이 변경될 때 실행되는 이벤트
      input, textarea, select 등에서 사용

      // input에 글자를 입력할 때마다 onChange가 발생
      */}
      <input
        type="text"
        value={text}
        onChange={c}
        placeholder="검색어를 입력하세요"
      />
      <p>입력한 내용 : {text}</p>

      <h1>상태 : {btn ? "♥" : "♡"}</h1>
      <h2>좋아요 수 : {count}</h2>
      <button type="button" onClick={like}>
        좋아요
      </button>

      <Heart />
    </>
  );
};

const Heart = ()=>{
  let [heart, setHeart] = useState(false);
  let [num, setNum] = useState(324);
  let push = ()=>{
    if(heart === false){
      setHeart(true);
      setNum(num + 1);
    } else{
      setHeart(false);
      setNum(num - 1);
    }
  }
  return(
    <>
    <h1>좋아요 : {heart ? '♥' : '♡' } / {num}</h1>
    <button type="button" onClick={push}>누르세요</button>
    {
      heart && <p>최고에요!</p>
    }

    </>
  );
}

export default App;
