const Header = () => {
  return (
    <header>
      <div className="header_i">
        {/* 로고 */}
        <div className="logo">
          <h1>
            <a href="#">LOGO</a>
          </h1>
        </div>

        {/* 메뉴 */}
        <nav>
          <ul>
            <li>
              <a href="#">menu-1</a>
            </li>
            <li>
              <a href="#">menu-2</a>
            </li>
            <li>
              <a href="#">menu-3</a>
            </li>
            <li>
              <a href="#">menu-4</a>
            </li>
          </ul>
        </nav>

        {/* 햄버거 바 */}
        <div className="ham">
          <div className="ham_i">
            <div className="line"></div>
            <div className="line"></div>
            <div className="line"></div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
