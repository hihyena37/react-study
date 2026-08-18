// 메뉴디테일
const MenuDe = ({selectMenu, onBack}) => {
  return (
    <div>
      <button type='button' onClick={onBack}>뒤로가기</button>

      <div className="box">
        <div className="boximg">
            <img src={selectMenu.img} alt={selectMenu.name} />
        </div>
        <div className="text">
            <h3>{selectMenu.name}</h3>
            <p>{selectMenu.price}</p>
            <span>{selectMenu.text}</span>
        </div>
      </div>

    </div>
  )
}

export default MenuDe
