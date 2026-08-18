import Header from "./Header";
import Hero from "./Hero";
import New from "./New";
import Footer from "./Footer";
import './style.css';

const App = () => {
    
  // 신상품 배열 리스트
  let list = [
    { id: 1, img: "/img/Props_img/image-1.jpg", name: "너도밀리터리1", price: 1079000 },
    { id: 2, img: "/img/Props_img/image-2.jpg", name: "설원의원시인", price: 164800 },
    { id: 3, img: "/img/Props_img/image-3.jpg", name: "너도밀리터리2", price: 164000 },
    { id: 4, img: "/img/Props_img/image-4.jpg", name: "힙합산타", price: 164000 },
    { id: 5, img: "/img/Props_img/image-5.jpg", name: "힙합콜라주", price: 251000 },
    { id: 6, img: "/img/Props_img/image-6.jpg", name: "나만멀쩡", price: 164000 },
    { id: 7, img: "/img/Props_img/image-7.jpg", name: "주운옷체험", price: 640000 },
    { id: 8, img: "/img/Props_img/image-8.jpg", name: "눈아픈패딩", price: 1079000 },
  ];

  return (
    <>
      <Header />
      <Hero />
      <New news={list} />
      {/* list 배열을 news라는 이름으로 New 컴포넌트에 전달 */}
      <Footer />
    </>
  );
};

export default App;
