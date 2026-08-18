import React from "react";

const Header = () => {
  return (
    <header>
      <div className="notice">
        <p>매장 공지사항이나 메세지 공유하기</p>
      </div>
      
      <div className="header_i">
        <nav>
          <ul>
            <li><a href="#">상표</a></li>
            <li><a href="#">남자들</a></li>
            <li><a href="#">여성</a></li>
            <li><a href="#">어린이</a></li>
            <li><a href="#">라이프스타일</a></li>
            <li><a href="#">갤러리</a></li>
            <li><a href="#">소식</a></li>
          </ul>
        </nav>

        <div className="logo">
            <h1>
                <a href="#">
                    <img src="/img/Props_img/image 1.jpg" alt="logo" />
                </a>
            </h1>
        </div>
      </div>
    </header>
  );
};

export default Header;
