import "./App.css";
import Test from "./Test";

function App() {
  return (
    <>
      {/*

    컴포넌트
    코드 재사용성 (동일한 컴포넌트를 여러 곳에서 사용할 수 있음)
    유지보수 : 각 컴포넌트는 독립적으로 관리되므로 수정이 쉽다
    효율성 : ui를 논리적인 단위로 나누어 개발 가능

    함수형 컴포넌트
    JS 함수로 정의
    간단하고 가독성이 좋다.
    HOOKs 사용해서 상태관리와 생며주기 기능을 구현 할 수있다.
    
    ⭐⭐⭐⭐⭐
    함수형 컴포넌트 제작 시 함수명의 첫 글자는 반드시!!!
    ⭐대문자⭐ 사용

    컴포넌트 설계원칙
    단일 책임 원칙 : 각 컴포넌트는 하나의 기능만 담당 해야 함
    재사용성 : 자주 사용되는 ui 요소는 컴포넌트로 만들어 재사용함
    계층구조 : 복잡한 ui 를 작은 컴포넌트로 나누고 이를 조합하여 구성

    컴포넌트 내부에 새로운 컴포넌트 제작시 기존 컴포넌트문법 이후에 제작

    ⭐⭐⭐새로운 컴포넌트 제작시 필수!!⭐⭐⭐
    전송 >> 컴포넌트 내보낼 장소에서 export()
     - export defalut 함수명
    호출 >> 컴포넌트 가져올 장소에서 import()
     - import 함수명 from "경로/컴포넌트.jsx"

    
    */}

      <div className="allbox">
        {/* <컴포넌트 / > → 컴포넌트 보여줘” */}
        <Box />
        <Box />
        <Box />
        <Box />
        <Box />
        <Test />
        <Item />
      </div>
    </>
  );
}

// 컴포넌트를 만들땐 주로 const 를 씀
const Box = () => {
  return (
    <div className="box">
      <h3>Box 컴포넌트</h3>
      <p>박스 컴포넌트 입니다.</p>
    </div>
  );
};

const Item = () => {
  return (
    <div className="item">
      <h3>Item 컴포넌트</h3>
      <p>item 컴포넌트 입니다</p>
    </div>
  );
};

export default App;
