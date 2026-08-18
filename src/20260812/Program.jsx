// 변수 프로그램 / 이미지, 텍스트 배열
const programs = [
  { image: "/img/digimon1.jpg", title: "플롯트몬 포토카드", name : "빛" },
  { image: "/img/digimon2.jpg", title: "가트몬 포토카드", name : "빛" },
  { image: "/img/digimon3.jpg", title: "파닥몬 포토카드", name : "희망" },
  { image: "/img/digimon4.jpg", title: "아구몬 포토카드", name : "용기" },
  { image: "/img/digimon5.jpg", title: "파피몬 포토카드", name : "우정" },
  { image: "/img/digimon6.jpg", title: "쉬라몬 포토카드", name : "성실" },
  { image: "/img/digimon7.jpg", title: "브이몬 포토카드", name : "용기" },
  { image: "/img/digimon8.jpg", title: "임프몬 포토카드", name : "성장" },
];

const Program = () => {
  return (
    <section id="program">
      <div className="program_i">
        <h2>PROGRAM</h2>
        <div className="allbox">
          {/* 자바스크립트 가져오기위해 {} 사용! */}
          {
            // programs.map() = 위의 변수배열 programs 안의 내용을 하나씩 꺼내 반복
          programs.map((value, index) => {
            // 현재 꺼낸 프로그램 하나마다 Box를 하나 만들어 반환
            return (
              // 현재 프로그램의 이미지와 제목을 Box에 전달
              // key={index} = React가 반복해서 만든 박스들을 구분하도록 순서 번호를 붙이기
              <Box 
              key={index} 
              image={value.image} 
              title={value.title} 
              name={value.name} />
            );
          })
          }
        </div>
      </div>
    </section>
  );
};

const Box = ({ image, title, name }) => {
  return (
    <div className="box">
      <div className="imgbox">
        <img src={image} alt={title} />
      </div>

      <div className="text">
        <h3>{title}</h3>
        <h4>
          {name}
          <span>2024년 y월 yy일 ~ y월 yy일</span>
        </h4>

        <p>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Magni
          perferendis rerum ipsa, ipsum ut totam dolores ipsam nihil corrupti?
          Voluptates quia natus quaerat animi repellat rem voluptatem quis qui
          itaque.
        </p>
      </div>
    </div>
  );
};

export default Program;
