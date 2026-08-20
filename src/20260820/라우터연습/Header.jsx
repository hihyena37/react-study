import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header>
      <div className="header_i">
        {/* 로고 */}
        <div className="logo">
          <h1>
            <Link to="/">
              <img src="/img/Rimg/bhc_logo.png" alt="logo" />
            </Link>
          </h1>
        </div>

        {/* 메뉴 */}
        <nav>
          <ul>
            <li>
              <Link to='/MenuInfo'>메뉴</Link>
            </li>
            <li>
              <Link>매장</Link>
            </li>
            <li>
              <Link to='/Startup'>창업</Link>
            </li>
            <li>
              <Link>브랜드</Link>
            </li>
            <li>
              <Link>고객센터</Link>
            </li>
            <li>
              <Link>로그인</Link>
            </li>
          </ul>
        </nav>

        {/* 버튼 */}
        <div className="header_btn">
          <button type="button">
            <Link>BHC</Link>
          </button>

          <button type="button">
            <Link>BHC몰</Link>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
