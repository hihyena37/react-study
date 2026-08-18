import { useState } from "react";
import Nav from "./Nav";
import List from "./List";
import MenuDe from "./MenuDe";
import './menu.css'

const App = () => {
  // 메뉴즈 배열
  let menus = [
    {
      id: 1,
      name: "조니워커 블루",
      category: "블렌디드",
      price: "330,000원",
      text: "조니워커 블루 라벨 입니다.",
      img: "/img/menu/item1.jfif",
    },
    {
      id: 2,
      name: "카발란 포트 솔리스트",
      category: "싱글몰트",
      price: "140,000원",
      text: "카발란 포트 솔리스트 입니다.",
      img: "/img/menu/item2.jfif",
    },
    {
      id: 3,
      name: "글렌피딕 18 vat 4",
      category: "싱글몰트",
      price: "104,000원",
      text: "글렌피딕 18 vat 4 입니다.",
      img: "/img/menu/item3.jfif",
    },
    {
      id: 4,
      name: "카발란 비노 바리끄 솔리스트",
      category: "싱글몰트",
      price: "280,000원",
      text: "카발란 비노 바리끄 솔리스트 .",
      img: "/img/menu/item4.jfif",
    },
    {
      id: 5,
      name: "잭다이니엘 허니",
      category: "버번",
      price: "69,000원",
      text: "잭다니엘 허니 입니다.",
      img: "/img/menu/item5.jfif",
    },
    {
      id: 6,
      name: "발렌타인 30년",
      category: "블렌디드",
      price: "540,000원",
      text: "발렌타인 30년 입니다.",
      img: "/img/menu/item6.jfif",
    },
    {
      id: 7,
      name: "로얄살루트 21년",
      category: "블렌디드",
      price: "240,000원",
      text: "로얄 살루트 21년 입니다.",
      img: "/img/menu/item7.jfif",
    },
    {
      id: 8,
      name: "발렌타인 21년",
      category: "블렌디드",
      price: "210,000원",
      text: "발렌타인 21년 입니다.",
      img: "/img/menu/item8.jfif",
    },
    {
      id: 9,
      name: "카발란 클래식",
      category: "싱글몰트",
      price: "70,000원",
      text: "카발란 싱글 몰트 입니다.",
      img: "/img/menu/item9.jfif",
    },
    {
      id: 10,
      name: "글렌알라키",
      category: "싱글몰트",
      price: "120,000원",
      text: "글렌알라키 싱글모트위스키 2012 빈티지 쿠베입니다.",
      img: "/img/menu/item10.jfif",
    },
    {
      id: 11,
      name: "마오타이",
      category: "백주",
      price: "520,000원",
      text: "마오타이 입니다.",
      img: "/img/menu/item1.jfif",
    },
    {
      id: 12,
      name: "안동소주",
      category: "전통주",
      price: "52,000원",
      text: "전통주 안동 소주 입니다.",
      img: "/img/menu/item2.jfif",
    },
  ];

  // state 상태변수 / 선택한 카테고리 기억
  let [state, setState] = useState({ category: "전체", w_id: null });

  // 선택한 데이터 가져오기
  let selectW = menus.find((menu) => menu.id === state.w_id);

  // 카테고리 필터링 // 조건 ? 참일 때 : 거짓일 때
  let filterMenu =
    state.category === "전체"
      ? menus
      : menus.filter((menu) => menu.category === state.category);

  // 카테고리 중복제거
  let categories = ["전체", ...new Set(menus.map((menu) => menu.category))];

  // 상태변경 핸들러 → 카테고리
  let setSelectedCategory = (category) =>
    setState((prev) => ({ ...prev, category }));

  // 상태변경 핸들러 → 리스트 선택
  let setSelectedMenu = (w_id) => setState((prev) => ({ ...prev, w_id }));

  console.log(selectW);

  return (
    <>
      <h1>주류 메뉴판</h1>

      <nav>
        <Nav categories={categories} setSelectedCategory={state.category} onSelectCategory={setSelectedCategory} />
      </nav>

      <div className="menu">
        {!state.w_id ? (
          <List menus={filterMenu} onSelectMenu={setSelectedMenu} />
        ) : (
          <MenuDe selectMenu={selectW} onBack={() => setSelectedMenu(null)} />
        )}
      </div>
    </>
  );
};

export default App;
