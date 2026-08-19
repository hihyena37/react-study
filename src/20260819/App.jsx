import React, { useEffect } from "react";
import { useState } from "react";

// ★ api호출은 useEffect에서!!!!

const App = () => {
  //   let [list, setList] = useState([]);

  //   const fetchData = async () => {
  //     try {
  //       // fetch로 데이터를 가져오고 응답 기다림
  //       const response = await fetch(
  //         "https://jsonplaceholder.typicode.com/posts",
  //       );
  //       console.log(response);

  //       // 데이터를 파싱하고 결과를 출력
  //       const data = await response.json();
  //       console.log(data);

  //       setList(data)

  //     } catch (error) {
  //       // 에러 발생시 에러 메세지 출력
  //     }
  //   };
  //   fetchData();



  let [list, setList] = useState([]);

  // 컴포넌트가 처음 렌더링 될때 실행
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts",
        );
        const data = await response.json();
        console.log(data);
        setList(data);
      } catch (error) {
        console.log("error", error);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      {/* 
      api : 서로 다른 소프트웨어 애플리케이션들이 데이터를 주고 받을 수 있게 해주는 인터페이스. 프론트엔드(react)와 백엔드(서버) 사이의 중간다리 역할

      1. fetch api 사용 (기본방법)

      2. async / await api 사용 (더 깔끔한 방법)

      3. axios 라이브러리 api 사용 (가장빠른방법)

      */}

      {console.log("렌더")}

      {
        list.map((lists)=>(
            <div key={lists.id}>
                <h2>{lists.title}</h2>
                <p>{lists.body}</p>
            </div>
        ))
      }
    </>
  );
};

export default App;
