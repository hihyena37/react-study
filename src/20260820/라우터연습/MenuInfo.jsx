import React, { useState } from "react";

const MenuInfo = () => {
  let [selectCate, setSelectCate] = useState('후라이드');
  // 메뉴들 배열
  let menus = [
    {
      id: 1,
      img: "/img/Rimg/c1.png",
      title: "콰삭톡 한마리",
      type: "Kwasak Tok",
      cate: "후라이드",
    },
    {
      id: 2,
      img: "/img/Rimg/c2.png",
      title: "콰삭톡 콤보",
      type: "Kwasak Tok",
      cate: "후라이드",
    },
    {
      id: 3,
      img: "/img/Rimg/c3.png",
      title: "콰삭톡 순살",
      type: "Kwasak Tok",
      cate: "후라이드",
    },
    {
      id: 4,
      img: "/img/Rimg/c4.png",
      title: "콰삭톡 윙",
      type: "Kwasak Tok",
      cate: "후라이드",
    },
    {
      id: 5,
      img: "/img/Rimg/c5.png",
      title: "콰삭톡 스틱",
      type: "Kwasak Tok",
      cate: "후라이드",
    },
    {
      id: 6,
      img: "/img/Rimg/c6.png",
      title: "콰삭킹 한마리",
      type: "Kwasak King",
      cate: "후라이드",
    },
    {
      id: 7,
      img: "/img/Rimg/c7.png",
      title: "콰삭킹 콤보",
      type: "Kwasak King",
      cate: "후라이드",
    },
    {
      id: 8,
      img: "/img/Rimg/c8.png",
      title: "콰삭킹 순살",
      type: "Kwasak King",
      cate: "후라이드",
    },
    {
      id: 9,
      img: "/img/Rimg/c9.png",
      title: "콰삭킹 윙",
      type: "Kwasak King",
      cate: "후라이드",
    },
    {
      id: 10,
      img: "/img/Rimg/c10.png",
      title: "콰삭킹 스틱",
      type: "Kwasak King",
      cate: "후라이드",
    },
    {
      id: 11,
      img: "/img/Rimg/c1.png",
      title: "콰삭톡 한마리",
      type: "Kwasak Tok",
      cate: "양념",
    },
    {
      id: 12,
      img: "/img/Rimg/c2.png",
      title: "콰삭톡 콤보",
      type: "Kwasak Tok",
      cate: "양념",
    },
    {
      id: 13,
      img: "/img/Rimg/c3.png",
      title: "콰삭톡 순살",
      type: "Kwasak Tok",
      cate: "양념",
    },
    {
      id: 14,
      img: "/img/Rimg/c4.png",
      title: "콰삭톡 윙",
      type: "Kwasak Tok",
      cate: "양념",
    },
    {
      id: 15,
      img: "/img/Rimg/c5.png",
      title: "콰삭톡 스틱",
      type: "Kwasak Tok",
      cate: "양념",
    },
    {
      id: 16,
      img: "/img/Rimg/c6.png",
      title: "콰삭킹 한마리",
      type: "Kwasak King",
      cate: "양념",
    },
  ];

  let filterMenu = menus.filter(
    (menu)=>menu.cate === selectCate
  )

  // 메뉴탭 배열
  let menutab = [
    "후라이드",
    "양념",
    "뿌링클",
    "킹시리즈",
    "핫시리즈",
    "세트메뉴",
  ];
  return (
    <>
      <Menuhero />

      <section id="menuinfo">
        <div className="menuinfo_i">
          {/* 메뉴탭 */}
          <div className="menutab">
            {menutab.map((tab) => (
              <button 
              key={tab} 
              type="button"
              onClick={()=>setSelectCate(tab)}
              className={selectCate === tab ? 'on' : ''}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* 메뉴박스 */}
          <div className="menubox">
            {filterMenu.map((menu) => (
              <Box key={menu.id} menu={menu} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

const Box = ({ menu }) => {
  return (
    <div className="box">
      <div className="imgbox">
        <img src={menu.img} alt={menu.title} />
      </div>

      <div className="text">
        <h3>{menu.title}</h3>
        <p>{menu.type}</p>
      </div>
    </div>
  );
};

const Menuhero = () => {
  return (
    <section id="menuhero">
      <h2>Menu</h2>
    </section>
  );
};

export default MenuInfo;
