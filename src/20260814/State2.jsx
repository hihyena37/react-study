import React, { useState } from "react";

const State2 = () => {
    let [like, setLike] = useState(false);
    let [count, setCount] = useState(33);

    let btnclick = ()=>{
        if(like){
            setLike(false);
            setCount( count - 1 );
        } else{
            setLike(true);
            setCount( count + 1 );
        }
    };

  return (
    <div>
      {/* 
      버튼 클릭시
      1. 흰색 하트에서 빨간색 하트로 변경
      2. 카운트 숫자 1증가
      3. 감사합니다 문구 생성

      버튼 재클릭시
      1. 빨간색 하트에서 흰색하트로 변경
      2. 카운트 숫자 1 감소
      3. 감사합니다 문구 사라지게      
      */}

      <button type="button" onClick={btnclick}>
        {like ? '❤' : '🤍'}
      </button>
      <p>좋아유 : {count}</p>
      {
        like && (<p>감사합니다.👍</p>)
        // like 조건이 참이면 오른쪽도 실행해,
        // like 조건이 거짓이면 오른쪽 무시
        // like 변수 자체가 ture와 false 둘 중 하나는 다 될 수 있는 불리언 값이기에 like 자체를 조건으로 바로 사용 가능

      }
    </div>
  );
};

export default State2;
