import React, { useState, useEffect } from "react";

const Key = () => {
  let [pressKey, setPressKey] = useState("");
  // 누른 키

  let [keyCode, setKeyCode] = useState("");
  // 받은 키 코드

  useEffect(() => {
    let KeyDown = (e) => {
      setKeyCode(e.keyCode);

      if (e.keyCode === 37) {
        setPressKey("👈 왼쪽");
      } else if (e.keyCode === 38) {
        setPressKey("👆 위쪽");
      } else if (e.keyCode === 39) {
        setPressKey("👉 오른쪽");
      } else if (e.keyCode === 40) {
        setPressKey("👇 아래쪽");
      }
    };

    window.addEventListener("keydown", KeyDown);
    // window: 현재 브라우저 창 전체
    // addEventListener: 이벤트 감지 기능 등록
    // "keydown": 키보드 키를 누르는 순간 발생하는 이벤트
    // KeyDown: 키를 눌렀을 때 실행할 함수

    return () => {
      window.removeEventListener("keydown", KeyDown);
    };
  }, []);
  return (
    <>
      <h2>키보드 키 감지</h2>
      {pressKey && <h2>눌린 키 : {pressKey}</h2>}
      <h3>키코드 : {keyCode}</h3>
    </>
  );
};

export default Key;
