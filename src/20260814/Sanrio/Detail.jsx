// 선택한 캐릭터 상세 정보
const Detail = ({ char, onBack }) => {
  return (
    <div className="detail">
      <button className="backBtn" type="button" onClick={onBack}>
        ← 목록으로
      </button>

      <div className="detailBox" style={{ backgroundColor: char.bg }}>
        <div className="detailImg">
          <img src={char.img} alt={char.name} />
        </div>

        <div className="detailText">
          <span className="cateBadge">{char.category}</span>
          <h2>{char.name}</h2>
          <p className="detailTag">{char.tag}</p>
          <p className="detailDesc">{char.text}</p>
        </div>
      </div>
    </div>
  );
};

export default Detail;
