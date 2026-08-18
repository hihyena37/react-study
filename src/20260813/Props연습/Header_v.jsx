import React from "react";

const Header_v = () => {
  return (
    <header>
      <div className="header_i">
        {/* 로고 */}
        <div className="logo">
          <h1>
            <a href="#">NAVER VIBE</a>
          </h1>
        </div>

        {/* 구독 버튼 */}
        <a className="subscribe" href="#">
          멤버십 구독
        </a>

        {/* 메뉴 */}
        <nav>
          <ul className="menu1">
            <li><a href="#">투데이</a></li>
            <li><a href="#">차트</a></li>
            <li><a href="#">최신앨범</a></li>
            <li><a href="#">DJ스테이션</a></li>
            <li><a href="#">VIBE MAG</a></li>
            <li><a href="#">이달의 노래</a></li>
          </ul>

          <div className="line"></div>

          <ul className="menu2">
            <li><a href="#">서비스 소개</a></li>
            <li><a href="#">내돈내듣</a></li>
            <li><a href="#">vibe 오디오</a></li>
            <li><a href="#">REWIND 2024</a></li>
            <li><a href="#">이용권 선물</a></li>
          </ul>
        </nav>

        {/* 설치 버튼 */}
        <a className="install" href="#">데스크톱앱 설치</a>
      </div>
    </header>
  );
};

export default Header_v;
