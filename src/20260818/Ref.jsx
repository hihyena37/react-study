import React, { useRef, useState } from 'react'

const Ref = () => {
    let [count, setCount] = useState(0);
    let count2 = useRef(0);

    let plus = ()=>{
        setCount(count + 1);
        console.log(count);

        count2.current += 1;
        console.log(count2.current);
    }

  return (
    <>
      {/* 
      useRef : 렌더링 과 관계없이 값을 저장하고 유지할 수 있게 도와주는 훅

      useRef로 저장한 값이 변경되어도 컴포넌트가 리렌더링 되지않음

      컴포넌트가 리렌더링 되어도 useRef의 값은 유지가 됨
      일반 변수와 달리 초기화 되지않음

      문법:

      let 데이터 = useRef(데이터 값)
      읽기, 수정, 변경 시 => 데이터.current
      */}

      {console.log("렌더")}
      <h2>count : {count} / count2 : {count2.current}</h2>
      <button type='button' onClick={plus}>1 증가</button>
    </>
  )
}

export default Ref
