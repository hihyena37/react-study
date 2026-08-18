import { useState } from "react";
import Header from "./Header";
import Nav from "./Nav";
import List from "./List";
import Detail from "./Detail";
import Footer from "./Footer";
import "./sanrio.css";

const App = () => {
  // 산리오 캐릭터 배열
  const chars = [
    {
      id: 1,
      name: "헬로키티",
      category: "귀여움",
      tag: "산리오 대표 캐릭터",
      text: "밝고 상냥한 성격의 헬로키티입니다.",
      img: "/img/Sanrioimg/1_kitty.png",
      hoverImg: "/img/Sanrioimg/1_kitty_hover.png",
      bg: "#E03B4B",
    },
    {
      id: 2,
      name: "마이멜로디",
      category: "귀여움",
      tag: "다정한 토끼 친구",
      text: "분홍색 두건이 잘 어울리는 마이멜로디입니다.",
      img: "/img/Sanrioimg/2_melody.png",
      hoverImg: "/img/Sanrioimg/2_melody_hover.png",
      bg: "#FFCADE",
    },
    {
      id: 3,
      name: "쿠로미",
      category: "장난꾸러기",
      tag: "장난꾸러기 토끼",
      text: "개성 넘치고 솔직한 매력을 가진 쿠로미입니다.",
      img: "/img/Sanrioimg/3_kuromi.png",
      hoverImg: "/img/Sanrioimg/3_kuromi_hover.png",
      bg: "#9C9B9B",
    },
    {
      id: 4,
      name: "시나모롤",
      category: "포근함",
      tag: "하늘을 나는 강아지",
      text: "긴 귀와 몽글몽글한 매력이 사랑스러운 시나모롤입니다.",
      img: "/img/Sanrioimg/4_cinnamoroll.png",
      hoverImg: "/img/Sanrioimg/4_cinnamoroll_hover.png",
      bg: "#BCECFF",
    },
    {
      id: 5,
      name: "폼폼푸린",
      category: "포근함",
      tag: "느긋한 강아지",
      text: "갈색 베레모가 잘 어울리는 폼폼푸린입니다.",
      img: "/img/Sanrioimg/5_pompompurin.png",
      hoverImg: "/img/Sanrioimg/5_pompompurin_hover.png",
      bg: "#FFE783",
    },
    {
      id: 6,
      name: "포차코",
      category: "활발함",
      tag: "활발한 강아지",
      text: "운동과 산책을 좋아하는 씩씩한 포차코입니다.",
      img: "/img/Sanrioimg/6_pochacco.png",
      hoverImg: "/img/Sanrioimg/6_pochacco_hover.png",
      bg: "#BCE8E8",
    },
    {
      id: 7,
      name: "케로케로케로피",
      category: "활발함",
      tag: "활기찬 개구리",
      text: "모험을 좋아하는 명랑한 케로케로케로피입니다.",
      img: "/img/Sanrioimg/7_keroppi.png",
      hoverImg: "/img/Sanrioimg/7_keroppi_hover.png",
      bg: "#CDE271",
    },
    {
      id: 8,
      name: "배드바츠마루",
      category: "장난꾸러기",
      tag: "장난꾸러기 펭귄",
      text: "삐죽한 머리가 매력적인 배드바츠마루입니다.",
      img: "/img/Sanrioimg/8_badtzmaru.png",
      hoverImg: "/img/Sanrioimg/8_badtzmaru_hover.png",
      bg: "#868686",
    },
    {
      id: 9,
      name: "리틀트윈스타",
      category: "귀여움",
      tag: "쌍둥이 별의 요정",
      text: "키키와 라라로 이루어진 리틀트윈스타입니다.",
      img: "/img/Sanrioimg/9_kikilala.png",
      hoverImg: "/img/Sanrioimg/9_kikilala_hover.png",
      bg: "#C1BDF4",
    },
    {
      id: 10,
      name: "턱시도샘",
      category: "장난꾸러기",
      tag: "멋쟁이 펭귄",
      text: "나비넥타이가 잘 어울리는 턱시도샘입니다.",
      img: "/img/Sanrioimg/10_tuxedosam.png",
      hoverImg: "/img/Sanrioimg/10_tuxedosam_hover.png",
      bg: "#91C1E8",
    },
    {
      id: 11,
      name: "구데타마",
      category: "포근함",
      tag: "귀찮은 달걀",
      text: "언제나 축 늘어져 있는 귀여운 구데타마입니다.",
      img: "/img/Sanrioimg/11_gudetama.png",
      hoverImg: "/img/Sanrioimg/11_gudetama_hover.png",
      bg: "#FFC25C",
    },
    {
      id: 12,
      name: "우사하나",
      category: "활발함",
      tag: "알록달록한 토끼",
      text: "꽃과 알록달록한 색깔이 잘 어울리는 우사하나입니다.",
      img: "/img/Sanrioimg/12_usahana.png",
      hoverImg: "/img/Sanrioimg/12_usahana_hover.png",
      bg: "#FF7E8B",
    },
  ];

  // 선택한 카테고리와 캐릭터 번호를 기억
  const [selected, setSelected] = useState({
    category: "전체",
    charId: null,
  });

  // 선택한 데이터 가져오기
  const selectedChar = chars.find((char) => char.id === selected.charId);

  // 카테고리 필터링 // 조건 ? 참일 때 : 거짓일 때
  const filterChars =
    selected.category === "전체"
      ? chars
      : chars.filter((char) => char.category === selected.category);

  // 화면에 보여줄 카테고리 버튼 순서
  const cates = ["전체", "귀여움", "활발함", "포근함", "장난꾸러기"];

  // 상태변경 핸들러 → 카테고리
  const selectCate = (category) =>
    setSelected((prev) => ({ ...prev, category, charId: null }));

  // 상태변경 핸들러 → 리스트 선택
  const selectChar = (charId) => setSelected((prev) => ({ ...prev, charId }));

  return (
    <>
      <div id="wrap">
        <Header />
        <div className="title">
          <h2>산리오 캐릭터 도감</h2>
        </div>
        <nav className="snb">
          <Nav
            cates={cates}
            selectedCate={selected.category}
            onSelect={selectCate}
          />
        </nav>

        <div className="charList">
          {!selected.charId ? (
            <List chars={filterChars} onSelect={selectChar} />
          ) : (
            <Detail char={selectedChar} onBack={() => selectChar(null)} />
          )}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default App;
