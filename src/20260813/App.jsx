import About from "./About";

const App = () => {
  let user = { name: "김태완", age: 20 }; // 객체
  let array = [1, 2, 3, 4, 5]; // 배열
  let handleClick = () => {
    alert("클릭!!");
  };

  let list = [
    { id:1 , name:'김태완', age:20 , role:'강사' },
    { id:2 , name:'김완태', age:23 , role:'디자이너' },
    { id:3 , name:'김형식', age:25 , role:'마케터' },
    { id:4 , name:'김찬호', age:33 , role:'스트리머' },
    { id:5 , name:'거지맨', age:28 , role:'노비' },
    { id:6 , name:'손익욱', age:22 , role:'유튜버' },
    { id:7 , name:'김지환', age:32 , role:'프로게이머' },
    { id:8 , name:'이한길', age:34 , role:'미용사' },
  ]

  return (
    <>
      {/* 
  ⭐⭐⭐⭐⭐
  Props
  : 부모 컴포넌트가 자식 컴포넌트에 전달하는 데이터 함수의 매개변수처럼 동작함

  리액트 : 단방향 데이터 흐름

  다양한 데이터 타입 : 문자열, 숫자, 배열, 객체, 함수 .. 등 다양한 타입의 데이터를 전달할 수 있음

  Props 사용시 주의사항
  - Props는 읽기전용, 자식 컴포넌트에서 직접 수정 불가
  - Props는 단방향 데이터 흐름을 유지해야함, 데이터는 항상 부모에서 자식으로 흘러야함
  - Props의 타입을 검사하고 기본값을 설정하는 것 이 좋음
  - 너무 많은 컴포넌트를 거쳐 Props를 전달하는 것은 좋지 않음
  - 함수를 Props로 전달할 때는 불필요한 리렌더링을 피하기 위해 Hooks(useCallback) 등을 사용하는 것이 좋음

  ⭐ props 기본 설정 ⭐
  <Box Props="값"/>
  const Box = (Props) => {
    return(
    <></>
     );
  }
  
  */}

      {/* ⭐1. 기본 값 전달 (문자열,숫자 등) */}
      {/* <About name="김태완" age={20}/> */}

      {/* ⭐2. 객체,배열 전달 */}
      {/* <About user={user} array={array}/> */}
      {/* 
  왼쪽 user: 자식에게 보낼 때 붙이는 이름표
  오른쪽 {user}: 부모가 가지고 있는 변수
  */}

      {/* ⭐3. 함수(이벤트 핸들러) 전달 */}
      {/* <About clickEvent={handleClick}/> */}

      {/* ⭐4. 여러개의 Props 한 번에 전달(스프레드 연산자) 전달 */}
      {/* <About {...user}/> */}

      {/* ⭐5. Props 기본값 설정(defaulProps) */}
      {/* <About age={20} /> */}
      {/* <About name={"김황태"} age={20} /> */}

      {/* ⭐⭐⭐ 6. Props 객체 동적생성 */}
      <About people={list}/>

    </>
  );
};

export default App;
