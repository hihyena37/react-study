import React from "react";

// New 컴포넌트에 부모가보낸 news 이름으로 list 배열받기
const New = ({news}) => {
  return (
    <section id="new">
      <div className="new_i">
        <h2>신상품</h2>
        <div className="allbox">

          {/* 자바스크립트 구간 */}
          {
          // news.map(()=>()) 끝에 소괄호인 이유
          // : {} 를 쓰면 안에 return 을 써야함.
          // : return을 생략하기위해 () 이걸 씀   
          news.map((item) => (
            <a href="#" className="box" key={item.id}>
              <div className="imgbox">
                <img src={item.img} alt={item.name} />
              </div>

              <div className="text">
                <p>{item.name}</p>
                <span>￦{item.price.toLocaleString()}원</span>
              </div>
            </a>
          ))
          }
          {/* 자바스크립트 구간 */}

        </div>
      </div>
    </section>
  );
};

export default New;
