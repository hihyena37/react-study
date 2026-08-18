import React from "react";
// import Stay from "./Stay";

const Dj = () => {
  let list = [
    { id: 1, img: "/img/Props_img2/b1.png", title: "지금인기" },
    { id: 2, img: "/img/Props_img2/b2.png", title: "힙터질때" },
    { id: 3, img: "/img/Props_img2/b3.png", title: "신났을때" },
    { id: 4, img: "/img/Props_img2/b4.png", title: "우울할때" },
    { id: 5, img: "/img/Props_img2/b5.png", title: "사랑할때" },
    { id: 6, img: "/img/Props_img2/b6.png", title: "집중할때" },
    { id: 7, img: "/img/Props_img2/b7.png", title: "멍때릴때" },
    { id: 8, img: "/img/Props_img2/b8.png", title: "운동할때" },
    { id: 9, img: "/img/Props_img2/b9.png", title: "휴식할때" },
    { id: 10, img: "/img/Props_img2/b10.png", title: "파티할때" },
    { id: 11, img: "/img/Props_img2/b11.png", title: "외로울때" },
    { id: 12, img: "/img/Props_img2/b12.png", title: "덜깼을때" },
    { id: 13, img: "/img/Props_img2/b13.png", title: "잠안올때" },
    { id: 14, img: "/img/Props_img2/b14.png", title: "지금인기" },
  ];

  return (
    <section id="dj">
      <div className="dj_i">
        <div className="title">
          <h2>DJ 스테이션</h2>
          <button type="button" className="them">
            <i className="bi bi-magic"></i> 테마
          </button>
        </div>

        <div className="stay">
          <h3>느낌별 스테이션</h3>
          <div className="allbox">
            <Stay cards={list} />
          </div>
        </div>
      </div>
    </section>
  );
};

const Stay = ({ cards }) => {
  return (
    <>
      {cards.map((card) => (
        <div className="box" key={card.id}>
          <a href="#">
            <img src={card.img} alt={card.title} />
          </a>
        </div>
      ))}
    </>
  );
};

export default Dj;
