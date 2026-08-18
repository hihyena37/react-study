import React from "react";

const Header = () => {
  return (
    <header>
        {/* 로고 */}
      <div className="logo">
        <h1>
          <a href="#">NAVER VIBE</a>
        </h1>
      </div>

      {/* 멤버십 구독 버튼 */}
      <div className="member_btn">
        <button type="button">멤버십 구독</button>
      </div>

      {/* 메뉴 */}
      <nav>
        <ul className="gnb">
            <li><a href="#">투데이</a></li>
            <li><a href="#">차트</a></li>
            <li><a href="#">최신앨범</a></li>
            <li><a href="#">DJ스테이션</a></li>
            <li><a href="#">VIBE MAG</a></li>
            <li><a href="#">이달의 노래</a></li>
        </ul>
        <div className="line"></div>
        <ul className="snb">
            <li><a href="#">서비스 소개</a></li>
            <li><a href="#">내돈내듣</a></li>
            <li><a href="#">vibe 오디오</a></li>
            <li><a href="#">REWIND 2026</a></li>
            <li><a href="#">이용권 선물</a></li>
        </ul>
      </nav>

      {/* 데스크 버튼 */}
      <div className="desk_btn">
        <button type="button">데스크톱앱 설치</button>
      </div>
    </header>
  );
};

export default Header;
