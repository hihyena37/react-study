import React, { useEffect, useState } from "react";

const App = () => {
  let num = 0;
  let [count, setCount] = useState(0);

  console.log("생성");

  let plus = () => {
    setCount(count + 1);
    num = num + 1;
  };

  useEffect(() => {
    // console.log("componentDidMount,api데이터호출");
    // console.log(count);
    console.log("useEffect-1");
  }, [count]);

  useEffect(() => {
    console.log("useEffect-2", count);
  }, [count]);
  return (
    <>
      {/* 
      리액트 함수형 컴포넌트 라이프사이클

      useEffect : 함수형 컴포넌트에서 라이트사이클을 주기위한 생명주기 함수
      useEffect > react에서 호출

      ⭐⭐⭐⭐⭐
      문법 :
      useEffect( () => { 콜백함수 }, [] );

      최초 렌더링 직후 1회 실행 > api 호출
      componentDidMount() >> uesEffect(()=>{실행문},[]);

      특정 값 변경시 업데이트 (state가 완전히 업데이트 되었을때 알려주는 역할)
      componentDidUpdate() >> useEffect(()=>{},[state]);
      
      컴포넌트 종료시 업데이트
      componentDidUnmount() >> useEffect(()=>{ return()=>{종료} }, []);
      
      */}

      {/* 1씩 증가 */}
      {console.log("렌더")}
      <h3>conut : {count} </h3>
      <h3>num : {num}</h3>
      <button type="button" onClick={plus}>
        {" "}
        증가{" "}
      </button>
    </>
  );
};

export default App;
