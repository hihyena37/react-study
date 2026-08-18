import React, { useEffect, useState } from "react";
import "./style.css";

const KeyE1 = () => {
  let [offset, setOffset] = useState({ x: 0, y: 0 });
  let move = 30;

  useEffect(() => {
    let kd = (e) => {
      switch (e.keyCode) {
        case 37:
          setOffset((prev) => ({ ...prev, x: prev.x - move }));
          break;
        case 39:
          setOffset((prev) => ({ ...prev, x: prev.x + move }));
          break;
        case 38:
          setOffset((prev) => ({ ...prev, y: prev.y - move }));
          break;
        case 40:
          setOffset((prev) => ({ ...prev, y: prev.y + move }));
          break;
        default:
          break;
      }
    };

    window.addEventListener("keydown", kd);

    return () => {
      window.removeEventListener("keydown", kd);
    };
  }, []);
  return (
    <>
      <img
        src="/img/Sanrioimg/4_cinnamoroll.png"
        alt="시나모롤"
        style={{
          transform: `translate(${offset.x}px, ${offset.y}px)`,
        }}
      />
    </>
  );
};

export default KeyE1;
