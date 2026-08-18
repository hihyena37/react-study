import React from "react";

const Header = () => {
  return (
    <header>
      <div className="logo">
        <h1>
          <a href="#">
            <img src="/img/Sanrioimg/logo.png" alt="logo" />
          </a>
        </h1>
      </div>

      <nav className="gnb">
            <ul>
                <li><a href="#">company</a></li>
                <li><a href="#">character</a></li>
                <li><a href="#">place</a></li>
                <li><a href="#">recruit</a></li>
            </ul>
        </nav>

        <div className="ham">
            <div className="ham_i">
                <div className="line"></div>
                <div className="line"></div>
                <div className="line"></div>
            </div>
        </div>
    </header>
  );
};

export default Header;
