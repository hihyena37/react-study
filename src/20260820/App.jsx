import React from "react";
import { Route, Routes } from "react-router-dom";
import Nav from "./Nav";
import Main from "./Main";
import About from "./About";
import Prod from "./Prod";

const App = () => {
  return (
    <>
      {/*
      
      Router(라우터) : React 에서 페이지간 이동 (라우팅)을 처리하기 위해 사용되는 라이브러리
      React는 기본적으로 spa 작동 방식으로 동작하므로 url이 변경되더라도 전체 페이지를 새로고침 하지 않고 필요한 부분만 업데이트 한다. 이를 통해 빠르고 부드러운 사용자 경험을 제공함.
      url 경로에 따라 특정 컴포넌트 렌더링 하여 여러 페이지 처럼 보이도록 구현

      - url 기반 화면 전환 : 사용자가 입력한 url에 따라 다른 컴포넌트 보여줌
      - spa 방식 유지 : 페이지 새로고침 없이 화면 전환
      - 동적라우팅 : 경로에 파라미터를 추가하여 동적으로 데이터를 처리
      - 중첩라우팅 : 한 페이지 안에서 또 다른 하위 페이지를 구성

      실행
      1. 라우터 라이브러리 설치
      npm install react-router-dom

      2. 기본설정 : BrowserRouter 앱 감싸기
      렌더링 되는 컴포넌트 url을 관리할 수 있도록 도와주는 컴포넌트
      제일 늦게 렌더링 되는 메인에
      
      import { BrowsweRouter } from "react-router-dom"; 추가,
      <BrowsweRouter>
        <App />
      </BrowsweRouter>
    
      브라우저라우터로 감싸기

      3. 라우팅 구현
      Routes > Route 설정
      url 경로에 따라 다른 컴포넌트 렌더링
      Route : 특정 경로(Path)에 매칭될 때 렌더링 할 컴포넌트를 지정
      <Route path="경로" element={ <렌더링할 컴포넌트/> }



      BrowserRouter : 전체 앱을 감싸는 최상위 라우터 컴포넌트
      Routes : 여러 Route를 그룹화 하는 컨테이너
      Route : 특정 경로와 컴포넌트를 매핑

      Link
      - 일반적인 내비게이션 메뉴 구현 시 사용
      - 단순페이지 이동 링크
      - 사용자가 클릭하는 모든 경우
      import { Link } from "react-router-dom";
      <Link to='/경로'> 내용 </Link>


      useNavigate
      - 폼 제출 후 리다이렉트
      - 조건부 페이지 이동
      - 타이머나 이벤트 핸들러 내에서의 이동
      - 프로그래밍적으로 페이지 이동을 제어해야 할 때
      import { useNavigate } from 'react-router-dom'
      const navigate = useNavigate(); > 훅 호출

      ex) 로그아웃상태일때 장바구니 클릭 > 로그인페이지로 이동
      ex) 상세페이지 뒤로가기

      */}

      <Nav />

      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/About" element={<About />} />
        <Route path="/Prod" element={<Prod />} />
      </Routes>
    </>
  );
};

export default App;
