import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer>
      <div className="footer_i">
        <nav>
            <ul className="f_menu">
                <li><Link>이용약관</Link></li>
                <li><Link>개인정보처리방침</Link></li>
                <li><Link>위치기반서비스이용약관</Link></li>
                <li><Link>영상정보처리기기운영방침</Link></li>
                <li><Link>이메일무단수집거부</Link></li>
            </ul>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
