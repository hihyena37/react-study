import React,{useState, useEffect} from "react";

// return
// : 현재 실행중인 함수를 끝내고, 호출한 곳으로 값을 돌려줌
// 1. 함수를 즉시 끝내는 리턴 / return;
// 2. 값을 돌려주는 리턴(반환) / return();

const Test = () => {
    let [count, setCount] = useState(10);
    let [running, setRunning] = useState(false);

    useEffect(()=>{
        if(!running) return;
        // running값이 true이면 리턴(종료) 무시하고 아래로 내려감. 반대로 false면 그대로 종료.

        if(count === 0){
            setRunning(false);
            return;
        }
        // 카운트가 0이면 running은 false.
        // 아래의 setTimeout을 만들지 않고 Effect 종료

        let timer = setTimeout(()=>{
            setCount(count - 1);
        },1000)
        // setTimeout() : 지정한 시간이 지난 뒤 함수를 한 번 실행 → 1초 후 count를 1 감소시키는 작업을 예약

        return () => clearTimeout(timer);
        // count나 running이 변경되어 Effect가 다시 실행되기 전, 또는 컴포넌트가 사라질때 기존에 만들어 놓은 setTimeout을 제거.

    },[count,running])
    // 의존성배열, count 또는 running 값이 변경되면 이 Effect를 다시 실행

    // 리셋
    let reset = ()=>{
        setCount(10);
        setRunning(false);
    }
  return (
    <>
      {/* 
      시작 버튼 클릭시 10초부터 카운트 다운
      0초가 되면 자동 완료, 완료시 문구 출력
      초기화 버튼 클릭시 리셋, 완료문구 사라지게
      */}

      <h2>카운트 다운</h2>
      <h2>{count} 초</h2>
      {count === 0 && <p>종료!</p>}
      <button type="button" onClick={()=>setRunning(true)}>시작</button>
      <button type="button" onClick={reset}>리셋</button>
    </>
  );
};

export default Test;
