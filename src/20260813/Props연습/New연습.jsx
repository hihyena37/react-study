import React from "react";

const New연습 = () => {
  let list = [
    { id: 1, title: "상품1", price: 1079000, img: "/img/Props_img/image-1.jpg" },
    { id: 2, title: "상품2", price: 164000, img: "/img/Props_img/image-2.jpg" },
    { id: 3, title: "상품3", price: 164000, img: "/img/Props_img/image-3.jpg" },
    { id: 4, title: "상품4", price: 164000, img: "/img/Props_img/image-4.jpg" },
    { id: 5, title: "상품5", price: 1056000, img: "/img/Props_img/image-5.jpg" },
    { id: 6, title: "상품6", price: 563000, img: "/img/Props_img/image-6.jpg" },
    { id: 7, title: "상품7", price: 557000, img: "/img/Props_img/image-7.jpg" },
    { id: 8, title: "상품8", price: 774000, img: "/img/Props_img/image-8.jpg" },
  ];

  return (
    <section className="new">
      <div className="new_i">
        <h2>신상품</h2>
        <div className="newItems">
          <NewItem list={list} />
        </div>
      </div>
    </section>
  );
};

const NewItem = ({ list }) => {
  console.log(list);
  return (
    <>
      {list.map((lists) => (
        <div className="item" key={lists.id}>
          <div className="imgBox">
            <img src={lists.img} alt={lists.title} />
          </div>
          <div className="itemText">
            <p className="title"> {lists.title} </p>
            <p className="price">￦{lists.price.toLocaleString()}</p>
          </div>
        </div>
      ))}
    </>
  );
};

export default New연습;
