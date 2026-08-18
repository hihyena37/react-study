import React, { useEffect, useState } from "react";
import "./style.css";

const KeyE = () => {
  let [offset, setOffset] = useState({ x: 0, y: 0 });
  let move = 30;

  useEffect(() => {
    // 키보드를 눌렀을 때 실행할 함수
    // e(이벤트) 어떤 키를 눌렀는지에 대한 정보가 들어옴
    let kd = (e) => {
      // 왼쪽
      if (e.keyCode === 37) {
        setOffset((offset) => {
          // 새로운 위치를 객체로 만들어 반환
          if(offset.x === 0){
            return offset;
          }
          return {
            x: offset.x - move,
            y: offset.y,
          };
        });
        // 위쪽
      } else if (e.keyCode === 38) {
        setOffset((offset) => {
            if(offset.y === 0){
            return offset;
          }
          return {
            x: offset.x,
            y: offset.y - move,
          };
        });
        // 오른쪽
      } else if (e.keyCode === 39) {
        setOffset((offset) => {
          return {
            x: offset.x + move,
            y: offset.y,
          };
        });
        // 아래쪽
      } else if (e.keyCode === 40) {
        setOffset((offset) => {
          return {
            x: offset.x,
            y: offset.y + move,
          };
        });
      }
    };

    window.addEventListener("keydown", kd);
    return () => {
      window.removeEventListener("keydown", kd);
    };
  }, []);
  return (
    <>
      {/* 
    방향 키 감지
    방향 키 눌렀을때 방향으로 30px 움직이게
    */}
      <img
        src="/img/Sanrioimg/1_kitty.png"
        alt="키티"
        style={{
          left: offset.x,
          top: offset.y,
        }}
      />
    </>
  );
};

export default KeyE;
